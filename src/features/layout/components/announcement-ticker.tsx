import { Fragment } from "react";

/**
 * AnnouncementTicker — the scrolling line above the header.
 *
 * The photographs in the catalogue show the original perfume's bottle; what a
 * customer receives is the Parfums de Foda bottle. The bar says so on every
 * route, before anything reaches a cart.
 *
 * Motion is CSS only — no JS, no animation library. One keyframe moves the
 * track by exactly one copy of the line, so the loop has no seam, and
 * `prefers-reduced-motion` swaps it for a single static, wrapping line. The
 * rules live in the `.ticker` block in `globals.css`; this component only
 * supplies the markup and the copies.
 */

/**
 * How many copies of the line ride the track. The track has to stay wider
 * than the viewport it scrolls through or the bar would be half empty on a
 * wide screen, and one copy is only ~430px. Eight copies cover a 3000px
 * viewport; the keyframe's 12.5% travel is one of these copies and must stay
 * in step with this number (100 / COPIES).
 */
const COPIES = 8;

export interface AnnouncementTickerProps {
  /** The line itself, resolved from locales/ar.json by the root layout. */
  text: string;
}

export function AnnouncementTicker({ text }: AnnouncementTickerProps) {
  return (
    <div className="ticker">
      {/* The first copy is the real content. The rest keep the track wide and
          are hidden from assistive technology, so the line is announced once. */}
      <div className="ticker__track">
        {Array.from({ length: COPIES }, (_, index) => (
          <Fragment key={index}>
            <span className="ticker__item" aria-hidden={index === 0 ? undefined : true}>
              {text}
            </span>
            <span className="ticker__sep" aria-hidden="true">
              ◆
            </span>
          </Fragment>
        ))}
      </div>
    </div>
  );
}
