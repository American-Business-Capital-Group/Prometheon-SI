"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { DATACENTERS, type DataCenterLocation } from "@/lib/datacenters";

const W = 960;
const H = 480;
const CLUSTER_PX = 46;

function project(lng: number, lat: number): [number, number] {
  return [((lng + 180) / 360) * W, ((90 - lat) / 180) * H];
}

type View = { k: number; x: number; y: number };
const IDENTITY: View = { k: 1, x: 0, y: 0 };

interface Cluster {
  x: number;
  y: number;
  items: DataCenterLocation[];
}

function clusterize(view: View): Cluster[] {
  const pts = DATACENTERS.map((d) => {
    const [px, py] = project(d.lng, d.lat);
    return { d, x: px * view.k + view.x, y: py * view.k + view.y };
  });
  const clusters: Cluster[] = [];
  for (const p of pts) {
    const found = clusters.find(
      (c) => Math.hypot(c.x - p.x, c.y - p.y) < CLUSTER_PX
    );
    if (found) {
      found.items.push(p.d);
      const n = found.items.length;
      found.x = (found.x * (n - 1) + p.x) / n;
      found.y = (found.y * (n - 1) + p.y) / n;
    } else {
      clusters.push({ x: p.x, y: p.y, items: [p.d] });
    }
  }
  return clusters;
}

interface GeomLike {
  type: string;
  coordinates: unknown;
}

function geometryToPath(geom: GeomLike): string {
  const polys: number[][][][] =
    geom.type === "Polygon"
      ? [geom.coordinates as number[][][]]
      : geom.type === "MultiPolygon"
        ? (geom.coordinates as number[][][][])
        : [];
  let d = "";
  for (const poly of polys) {
    for (const ring of poly) {
      ring.forEach(([lng, lat], i) => {
        const [x, y] = project(lng, lat);
        d += `${i === 0 ? "M" : "L"}${x.toFixed(0)},${y.toFixed(0)}`;
      });
      d += "Z";
    }
  }
  return d;
}

export default function DataCenterMap() {
  const [land, setLand] = useState<string[]>([]);
  const [view, setView] = useState<View>(IDENTITY);
  const [selected, setSelected] = useState<DataCenterLocation | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const drag = useRef<{ sx: number; sy: number; vx: number; vy: number } | null>(
    null
  );

  useEffect(() => {
    let live = true;
    fetch("/world.geojson")
      .then((r) => r.json())
      .then((gj: { features: { geometry: GeomLike }[] }) => {
        if (!live) return;
        setLand(gj.features.map((f) => geometryToPath(f.geometry)));
      })
      .catch(() => setLand([]));
    return () => {
      live = false;
    };
  }, []);

  useEffect(() => {
    const el = svgRef.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      setView((v) => zoomAt(v, e.offsetX, e.offsetY, e.deltaY < 0 ? 1.15 : 1 / 1.15));
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, []);

  const clusters = useMemo(() => clusterize(view), [view]);

  function zoomAt(v: View, cx: number, cy: number, f: number): View {
    const k = Math.min(12, Math.max(1, v.k * f));
    const s = k / v.k;
    return { k, x: cx - (cx - v.x) * s, y: cy - (cy - v.y) * s };
  }

  function centerOn(d: DataCenterLocation, k: number) {
    const [px, py] = project(d.lng, d.lat);
    setView({ k, x: W / 2 - px * k, y: H / 2 - py * k });
    setSelected(d);
  }

  return (
    <div className="dc-map">
      <div className="dc-map-head">
        <span className="dc-map-brand">PROMETHEON SI</span>
        <span className="dc-map-count">
          Global footprint — {DATACENTERS.length} locations
        </span>
      </div>
      <svg
        ref={svgRef}
        viewBox={`0 0 ${W} ${H}`}
        className="dc-map-svg"
        role="img"
        aria-label="World map of Prometheon SI data center locations"
        onPointerDown={(e) => {
          drag.current = { sx: e.clientX, sy: e.clientY, vx: view.x, vy: view.y };
        }}
        onPointerMove={(e) => {
          if (!drag.current || !svgRef.current) return;
          const rect = svgRef.current.getBoundingClientRect();
          const dx = ((e.clientX - drag.current.sx) / rect.width) * W;
          const dy = ((e.clientY - drag.current.sy) / rect.height) * H;
          setView((v) => ({ ...v, x: drag.current!.vx + dx, y: drag.current!.vy + dy }));
        }}
        onPointerUp={() => (drag.current = null)}
        onPointerLeave={() => (drag.current = null)}
      >
        <rect x={0} y={0} width={W} height={H} fill="#0d0e10" />
        <g transform={`translate(${view.x},${view.y}) scale(${view.k})`}>
          {land.map((d, i) => (
            <path key={i} d={d} fill="#232323" stroke="#5a472a" strokeWidth={0.6 / view.k + 0.3} />
          ))}
        </g>
        {clusters.map((c, i) =>
          c.items.length > 1 ? (
            <g
              key={i}
              className="dc-cluster"
              onClick={() => {
                const [px, py] = project(c.items[0].lng, c.items[0].lat);
                setView((v) => {
                  const k = Math.min(12, v.k * 2);
                  return { k, x: W / 2 - px * k, y: H / 2 - py * k };
                });
              }}
            >
              <circle cx={c.x} cy={c.y} r={14} fill="#b8864c" stroke="#e4b97b" strokeWidth={2} />
              <text x={c.x} y={c.y + 4} textAnchor="middle" className="dc-cluster-n">
                {c.items.length}
              </text>
            </g>
          ) : (
            <circle
              key={i}
              cx={c.x}
              cy={c.y}
              r={selected === c.items[0] ? 8 : 5.5}
              fill={selected === c.items[0] ? "#e4b97b" : "#b8864c"}
              stroke="#e4b97b"
              strokeWidth={1.5}
              className="dc-marker"
              onClick={() => setSelected(c.items[0])}
            >
              <title>{c.items[0].name}</title>
            </circle>
          )
        )}
      </svg>
      <div className="dc-map-bar">
        <div className="dc-map-controls">
          <button type="button" aria-label="Zoom in" onClick={() => setView((v) => zoomAt(v, W / 2, H / 2, 1.4))}>+</button>
          <button type="button" aria-label="Zoom out" onClick={() => setView((v) => zoomAt(v, W / 2, H / 2, 1 / 1.4))}>−</button>
          <button type="button" aria-label="Reset view" onClick={() => { setView(IDENTITY); setSelected(null); }}>Reset</button>
        </div>
        <select
          className="dc-map-select"
          aria-label="Explore all 57 locations"
          value={selected ? DATACENTERS.indexOf(selected) : ""}
          onChange={(e) => {
            const idx = Number(e.target.value);
            if (!Number.isNaN(idx) && DATACENTERS[idx]) centerOn(DATACENTERS[idx], 3);
          }}
        >
          <option value="">Explore all {DATACENTERS.length} locations…</option>
          {DATACENTERS.map((d, i) => (
            <option key={i} value={i}>
              {d.name}
            </option>
          ))}
        </select>
      </div>
      <div className="dc-map-info" aria-live="polite">
        {selected ? (
          <>
            <strong>{selected.name}</strong> — approximate location shown. Drag
            to pan, scroll to zoom, select a numbered cluster to expand it.
          </>
        ) : (
          "Drag to pan, scroll to zoom. Gold markers are data center locations; numbered markers group nearby locations — select one to expand it."
        )}
      </div>
      <div className="dc-map-foot">
        <span>Prometheon SI</span>
        <span>
          Map: <a href="https://naturalearthdata.com" target="_blank" rel="noreferrer">Natural Earth</a>
        </span>
      </div>
    </div>
  );
}
