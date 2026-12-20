import type { NowBuildingView } from "@/lib/nowBuilding";

/**
 * Live "building in public" card. Visual language matches the old hero glass
 * panel: translucent blue field, hairline border, mono labels, pink status dot.
 */
export default function NowBuildingPanel({ item }: { item: NowBuildingView }) {
  const inProgress = /progress/i.test(item.status);

  return (
    <aside className="hero-now" aria-label="Now building">
      <p className="now-head">
        <span className="rule" aria-hidden="true" />
        <span>
          Now building <span className="accent">&mdash; in public</span>
        </span>
        <span className="now-live">
          <span className={`ws-dot ${inProgress ? "ws-prog" : "ws-live"}`} aria-hidden="true" />
          Current
        </span>
      </p>

      <div className="now-body">
        <p className="now-status">
          <span className={`ws-dot ${inProgress ? "ws-prog" : "ws-live"}`} aria-hidden="true" />
          {item.status}
        </p>
        <h2 className="now-title">{item.project}</h2>
        {item.liveName ? (
          <p className="now-live-name">Live tool: {item.liveName}</p>
        ) : null}
        <p className="now-summary">{item.summary}</p>

        <div className="now-change">
          <p className="now-kicker">
            Latest change
            {item.latestChangeIsPlaceholder ? (
              <span className="now-placeholder">Placeholder</span>
            ) : null}
          </p>
          <p className="now-change-copy">{item.latestChange}</p>
        </div>

        <p className="now-updated">
          <span className="now-kicker">{item.updatedAtLabel}</span>
          <time dateTime={item.updatedAt}>
            {item.updatedAtDisplay}
            {item.updatedRelative ? ` · ${item.updatedRelative}` : ""}
          </time>
        </p>

        <div className="now-actions">
          {item.url ? (
            <a className="now-link" href={item.url} target="_blank" rel="noopener">
              {item.urlLabel ?? "Open project"} <span aria-hidden="true">↗</span>
            </a>
          ) : null}
          <a className="now-link now-link--ghost" href="#lab">
            See it in the Lab <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </aside>
  );
}
