"use client";

import { useEffect, useRef } from "react";

/**
 * ClaudeBar — compact macOS menu-bar + popover demo. Shows a faux menu bar with
 * a usage chip, then a popover with plan-usage bars and a cost total. Auto-plays
 * when scrolled into view; respects prefers-reduced-motion (shows the open state).
 *
 * Placeholder until a real screenshot lands at public/demos/claudebar-menubar.png
 * (source: ClaudeBar docs/menubar.png on iCloud).
 */
export default function ClaudeBarDemo() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let timers: number[] = [];
    let playing = false;
    const at = (ms: number, fn: () => void) => timers.push(window.setTimeout(fn, ms));
    const clearTimers = () => {
      timers.forEach(clearTimeout);
      timers = [];
    };

    const play = () => {
      clearTimers();
      root.dataset.state = "idle";
      at(400, () => {
        root.dataset.state = "open";
      });
      at(4200, () => {
        if (playing) play();
      });
    };

    if (reduce) {
      root.dataset.state = "open";
      return;
    }

    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          if (!playing) {
            playing = true;
            play();
          }
        } else {
          playing = false;
          clearTimers();
          root.dataset.state = "idle";
        }
      },
      { threshold: 0.35 }
    );
    io.observe(root);
    return () => {
      io.disconnect();
      clearTimers();
    };
  }, []);

  return (
    <div className="mbar-demo claudebar-demo" ref={rootRef} data-state="idle" aria-hidden="true">
      <div className="mbar-desk">
        <div className="mbar-strip">
          <span className="mbar-apple" aria-hidden="true">
            <svg width="12" height="12" viewBox="0 0 14 17" fill="currentColor">
              <path d="M13.05 5.8c-.08.06-1.48.85-1.48 2.6 0 2.03 1.78 2.75 1.84 2.77-.03.07-.29.98-.95 1.94-.59.86-1.2 1.72-2.16 1.72-.95 0-1.26-.55-2.42-.55-1.13 0-1.53.57-2.44.57-.95 0-1.61-.9-2.2-1.78C2.4 11.4 1.7 9.05 1.7 6.85c0-3.53 2.3-5.4 4.55-5.4 1.13 0 2.07.74 2.78.74.68 0 1.74-.79 3.04-.79.49 0 2.26.05 3.36 1.7l-2.38 2.7ZM9.5.9c.5-.6.9-1.43.9-2.26 0-.12-.01-.23-.03-.33-.86.03-1.89.57-2.5 1.29-.48.55-.93 1.39-.93 2.24 0 .13.02.26.03.3.05.01.13.02.2.02.78 0 1.76-.52 2.33-1.26Z" />
            </svg>
          </span>
          <span className="mbar-app">ClaudeBar</span>
          <span className="mbar-spacer" />
          <span className="mbar-chip is-active">
            <span className="mbar-chip-dot" />
            $4.82
          </span>
          <span className="mbar-clock">9:41</span>
        </div>

        <div className="mbar-popover">
          <div className="mbar-pop-hd">
            <span className="mbar-pop-title">Claude Code</span>
            <span className="mbar-pop-sub">Today · Max plan</span>
          </div>

          <div className="mbar-metric">
            <div className="mbar-metric-row">
              <span>Session</span>
              <b>$1.24</b>
            </div>
            <div className="mbar-metric-row">
              <span>Today</span>
              <b>$4.82</b>
            </div>
            <div className="mbar-metric-row">
              <span>This week</span>
              <b>$31.07</b>
            </div>
          </div>

          <div className="mbar-bars">
            <div className="mbar-bar">
              <div className="mbar-bar-meta">
                <span>5-hour</span>
                <span>62%</span>
              </div>
              <div className="mbar-bar-track">
                <i style={{ width: "62%" }} />
              </div>
            </div>
            <div className="mbar-bar">
              <div className="mbar-bar-meta">
                <span>Weekly</span>
                <span>41%</span>
              </div>
              <div className="mbar-bar-track">
                <i className="is-week" style={{ width: "41%" }} />
              </div>
            </div>
          </div>

          <div className="mbar-pop-ft mono">Exact to the token</div>
        </div>
      </div>
    </div>
  );
}
