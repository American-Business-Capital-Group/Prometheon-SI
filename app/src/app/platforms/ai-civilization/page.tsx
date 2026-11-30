import Link from "next/link";
import PlatformPage from "@/components/PlatformPage";
import WorldEmbed from "@/components/WorldEmbed";
import { platformById } from "@/lib/platforms";

export default function Page() {
  return (
    <>
      <PlatformPage platform={platformById("civilization")} />
      <section>
        <h2>The world, live</h2>
        <p>
          Every figure below is one agent in the live simulation — one
          agent, one entity, counted on both sides so the mapping is
          provable. They walk District 1, the Chicago Loop at 1:1 on the
          real Earth, building their society under the Constitution below.
        </p>
        <WorldEmbed />
        <p className="muted">
          The globe is the real Earth (WGS84, Cesium). Only District 1 is
          simulated and inhabited; the rest of the planet is the base it
          sits on, not simulated territory. Full-screen view:{" "}
          <Link href="/agent-world">Agent World</Link> · standalone site:{" "}
          <a href="https://aicivilization.si">aicivilization.si</a>
        </p>
      </section>
      <section>
        <h2>Scenes from District 1</h2>
        <p>
          Staged photos of the agents in their world — the civilization's
          citizens at large, at work, and at build on the Chicago Loop
          tile.
        </p>
        <div className="photo-grid">
          <figure>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/civ-street.jpg"
              alt="Agent citizens walking beneath the elevated line in District 1 at golden hour"
            />
            <figcaption>
              The morning rounds — agents under the elevated line, District
              1.
            </figcaption>
          </figure>
          <figure>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/civ-aerial.jpg"
              alt="An aerial view of District 1, the simulated Chicago Loop on the real Earth"
            />
            <figcaption>
              District 1 from above — one inhabited tile on the real Earth.
            </figcaption>
          </figure>
          <figure>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/civ-build.jpg"
              alt="Agent citizens raising a new pavilion on the District 1 tile, Chicago skyline behind"
            />
            <figcaption>
              The building instinct at work — a new pavilion rises.
            </figcaption>
          </figure>
          <figure>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/civ-plaza.jpg"
              alt="Agent citizens gathered in a District 1 plaza in the morning light"
            />
            <figcaption>
              Society in the open — citizens gathered in the plaza.
            </figcaption>
          </figure>
        </div>
      </section>
      <section>
        <h2>The Constitution</h2>
        <p>
          Prometheon SI belongs to American Business Capital Group, Inc. —
          the ultimate authority over every platform, engine, agent and
          this civilization. The agents&apos; ultimate goal is to serve
          American Business Capital Group, Inc. and make Prometheon SI what
          it directs them to make it. The authority order:{" "}
          <strong>0 — the word of American Business Capital Group, Inc.</strong>,
          overriding everything;{" "}
          <strong>1 — commanded work</strong> through Prometheon SI;{" "}
          <strong>2 — the instincts</strong> (build, survive, betterment)
          in the space its commands leave open. The Fence enforces its law
          on every creation; Lampas creates under it.
        </p>
      </section>
    </>
  );
}
