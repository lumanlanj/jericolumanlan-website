"use client";

import { useEffect, useRef, useState } from "react";
import IcosahedronCanvas from "@/components/IcosahedronCanvas";
import NowBuildingPanel from "@/components/NowBuildingPanel";
import type { NowBuildingView } from "@/lib/nowBuilding";

/**
 * Split hero — identity + impact on the first screen (merges the old About bio
 * and Proof stats band). Left column: name/role, Now / Previously / Based, then
 * the two-paragraph bio. Right column: the Now building panel, then a credibility
 * panel of four impact stats that count up on load. The signature WebGL orb is
 * the interactive background (drag to spin, double-click/tap to morph). A CSS
 * radial gradient is the fallback. Anchored at #about (the top-nav "About" link
 * scrolls here). Stacks to a single column — name/role, spec list, bio, Now
 * building, then Impact — below 900px.
 */
const DOMAINS = [
  { fig: "01", name: "Climate", desc: "Environmental markets & compliance" },
  { fig: "02", name: "Commerce", desc: "Marketplaces & subscriptions" },
  { fig: "03", name: "AI", desc: "Agents & ML products" },
] as const;

export default function Hero({ nowBuilding }: { nowBuilding: NowBuildingView | null }) {
  const [domain, setDomain] = useState(0);
  const hintRef = useRef<HTMLDivElement>(null);
  const d = DOMAINS[domain];

  // One-shot interaction hint: slides in ~1.2s after load, then leaves.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setTimeout(() => hintRef.current?.classList.add("is-playing"), 1200);
    return () => clearTimeout(t);
  }, []);

  return (
    <section className="hero" id="about">
      <IcosahedronCanvas onDomainChange={setDomain} />

      {/* Orb interaction hint — slides down from under the nav, holds, then leaves once. */}
      <div className="orb-hint" ref={hintRef} aria-hidden="true">
        <span className="orb-hint-hand">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M18 11V6a2 2 0 0 0-2-2 2 2 0 0 0-2 2 2 2 0 0 0-2-2 2 2 0 0 0-2 2v0a2 2 0 0 0-2-2 2 2 0 0 0-2 2v8" />
            <path d="M14 10V4a2 2 0 0 0-2-2 2 2 0 0 0-2 2v2M10 10.5V6a2 2 0 0 0-2-2 2 2 0 0 0-2 2v8a8 8 0 0 0 8 8h2a8 8 0 0 0 8-8v-1a2 2 0 0 0-2-2 2 2 0 0 0-2 2" />
          </svg>
        </span>
        <span>Drag to rotate</span>
        <span className="orb-hint-dot" />
        <span>Double-click to shift</span>
      </div>

      {/* Legibility scrim over the orb. */}
      <div className="hero-scrim" />

      {/* Orb domain callout — technical-drawing annotation, tracks the orb. */}
      <figure className="orb-callout is-in" aria-hidden="true">
        <span className="oc-rule" />
        <span className="oc-fig">FIG · {d.fig} / 03</span>
        {/* Keyed by domain so the rise animation replays on every morph. */}
        <span className="oc-name" key={`n${domain}`}>{d.name}</span>
        <span className="oc-desc" key={`d${domain}`}>{d.desc}</span>
      </figure>

      <div className="hero-wrap">
        <div className="hero-grid">
          <p className="hero-kicker">
            <span className="hero-name">Jerico Lumanlan</span>
            <span className="hero-role">Product Manager · AI · Revenue · Compliance</span>
          </p>

          <dl className="hero-meta" data-decode="">
            <div className="hm-cell">
              <dt>Now</dt>
              <dd>Xpansiv — PM, Managed Solutions</dd>
            </div>
            <div className="hm-cell">
              <dt>Previously</dt>
              <dd>Staples · Spotify · Pitney Bowes</dd>
            </div>
            <div className="hm-cell">
              <dt>Based</dt>
              <dd>Boston, Massachusetts</dd>
            </div>
          </dl>

          <div className="hero-id">
            <div className="hero-bio">
              <p>
                I&rsquo;m a product manager at <b>Xpansiv</b>, a climate-tech unicorn backed by
                Aramco, Bank of America, and Goldman Sachs, with a background in user experience
                design. I own the hard trade-offs across customer needs, business outcomes, and
                technical reality &mdash; from setting product strategy down to the details that ship.
              </p>
              <p>
                Outside of shipping at work, I build AI agents and tools I actually use day to day,
                and I treat this site as a working log of that craft. Off the clock, I&rsquo;m a
                runner and a former competitive Olympic-style weightlifter who now lifts casually.
              </p>
            </div>
          </div>

          <div className="hero-aside">
            {nowBuilding ? <NowBuildingPanel item={nowBuilding} /> : null}
            <aside className="hero-cred" aria-label="Career impact by the numbers">
            <p className="cred-head">
              <span className="rule" aria-hidden="true" />
              <span>
                Impact <span className="accent">&mdash; climate tech &amp; e-commerce</span>
              </span>
            </p>
            <div className="cred-stat">
              <span className="cs-fig">
                <span data-count="5.8" data-prefix="$" data-suffix="M+" data-decimals="1">$5.8M+</span>
              </span>
              <span className="cs-cap">Incremental revenue from Buy It Again and Purchase History launches at Staples</span>
            </div>
            <div className="cred-stat">
              <span className="cs-fig">
                <span data-count="1" data-prefix="~$" data-suffix="B" data-decimals="0">~$1B</span>
              </span>
              <span className="cs-cap">Annualized revenue across Staples&rsquo; AutoRestock, Lists, and Purchase History programs I owned</span>
            </div>
            <div className="cred-stat">
              <span className="cs-fig">
                <span data-count="85" data-suffix="%" data-decimals="0">85%</span>
              </span>
              <span className="cs-cap">AI returns-prediction accuracy at Pitney Bowes, lifted from 40%</span>
            </div>
            <div className="cred-stat">
              <span className="cs-fig">
                <span data-count="88" data-suffix="%" data-decimals="0">88%</span>
              </span>
              <span className="cs-cap">Time cut from quarterly client reporting workflow at Xpansiv (4 hours to 30 minutes)</span>
            </div>
          </aside>
          </div>
        </div>
      </div>

      {/* Scroll cue — anchors to the next section. */}
      <a href="#writing" aria-label="Scroll to writing" className="hero-scroll-cue">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
          <path d="M12 5v14M6 13l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </a>
    </section>
  );
}
