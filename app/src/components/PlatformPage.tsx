import Link from "next/link";
import type { Platform } from "@/lib/platforms";

export default function PlatformPage({ platform }: { platform: Platform }) {
  return (
    <>
      <section className="hero">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className="platform-badge"
          src={platform.badge}
          alt={`${platform.name} badge`}
        />
        <h1>{platform.name}</h1>
        <p className="lede">{platform.tagline}</p>
        <p className="tagline">Powering human achievement.</p>
      </section>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        className="banner-img"
        src={platform.art}
        alt={`${platform.name} — platform art`}
      />
      {platform.description.map((para, i) => (
        <p key={i}>{para}</p>
      ))}

      <div className="sample-box">
        <h3>Sample — {platform.name}</h3>
        <p className="muted" style={{ fontSize: "0.85rem", marginTop: 0 }}>
          Sample exchange, drawn from a verified live run of this platform.
          It is a sample, not a live demo — open the app to run your own.
        </p>
        <div className="sample-turn">
          <span className="who">You</span>
          <p>{platform.sample.prompt}</p>
        </div>
        <div className="sample-turn">
          <span className="who">{platform.name}</span>
          <p>{platform.sample.answer}</p>
        </div>
        <p className="sample-route">Route: {platform.sample.route}</p>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className="platform-logo sample-logo"
          src={platform.logo}
          alt={`${platform.name} logo`}
        />
        {platform.id === "prometheon" && (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img
            className="sample-gif"
            src="/images/Badge-Light.gif"
            alt="Prometheon SI badge — animated light emblem"
          />
        )}
      </div>

      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        className="banner-img"
        src={platform.scene}
        alt={`${platform.name} — in the world`}
      />
      {platform.badgeAngled && (
        <>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="badge-angled"
            src={platform.badgeAngled}
            alt={`${platform.name} badge — product view`}
          />
          <p className="muted">The {platform.name} badge.</p>
        </>
      )}
      {(platform.id === "lampas" || platform.id === "ignis") && (
        <>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="platform-badge"
            src="/badges/badge-pyr-web.jpg"
            alt="Pyr Neural Network badge"
          />
          <p className="muted">
            {platform.name} runs on the Pyr Neural Network.
          </p>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="badge-angled"
            src="/badges/badge-pyr-angled-web.jpg"
            alt="Pyr Neural Network badge — product view"
          />
          <p className="muted">The Pyr Neural Network badge.</p>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="banner-img"
            src="/images/platform-pyr.jpg"
            alt="Pyr Neural Network"
          />
        </>
      )}

      <p>
        <Link href={`/chat?platform=${platform.id}`} className="btn">
          Open in chat
        </Link>{" "}
        <Link href="/download" className="btn">
          Download App
        </Link>{" "}
        <Link href="/subscribe" className="btn secondary">
          See packages
        </Link>
      </p>
      <p className="muted">
        {platform.label} is one of the five platforms in the unified
        Prometheon SI app — all five are available in the desktop app once
        downloaded, under the same account. Chats can be grouped into
        projects, pinned to your app shelf as internal apps, and branched
        into sub-chats.
      </p>
    </>
  );
}
