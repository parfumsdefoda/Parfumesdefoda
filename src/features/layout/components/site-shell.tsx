"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { isCheckoutPath } from "@/lib/route-shell";
// Direct module import, not the feature barrel: the barrel also re-exports the
// (now lazy) drawer, and a barrel import would put it back in first-load JS.
import { CartShell, type CartShellProps } from "@/features/cart/components/cart-shell";
import { HeaderBar, type HeaderBarProps } from "./header-bar";
import {
  AnnouncementTicker,
  type AnnouncementTickerProps,
} from "./announcement-ticker";
import { Footer, type FooterProps } from "./footer";

export interface SiteShellProps {
  /** Everything the header needs except the route-derived `reduced` flag. */
  header: Omit<HeaderBarProps, "reduced">;
  /** The scrolling line that sits above the header on every route. */
  ticker: AnnouncementTickerProps;
  footer: Omit<FooterProps, "reduced">;
  /** The cart drawer is shell chrome: one instance for every route. */
  cart: CartShellProps;
  children: ReactNode;
}

/**
 * SiteShell — the header and footer every route wears.
 *
 * Mounted once by the root layout, so a product page, a category page and the
 * homepage all get the same navigation (before this, only the homepage had a
 * header at all). The checkout flow is the only exception: it keeps the logo
 * and a way back to the cart, and drops the navigation and the footer links.
 */
export function SiteShell({ header, ticker, footer, cart, children }: SiteShellProps) {
  const pathname = usePathname() ?? "/";
  const reduced = isCheckoutPath(pathname);

  return (
    <div className="flex min-h-screen flex-col">
      {/* The ticker and the header share one sticky block. That is what keeps
          them from ever overlapping: the header smart-hides by sliding up
          behind the ticker, and the ticker stays on screen at the very top. */}
      <div className="site-chrome">
        <AnnouncementTicker {...ticker} />
        <HeaderBar {...header} reduced={reduced} />
      </div>
      {/* tabIndex=-1 is the skip link's focus target: without it, focusing
          #main-content is a silent no-op and keyboard users stay at the top.
          The header floats, so the page carries its offset — the homepage hero
          eats it back with a negative margin and runs under the capsule. */}
      <main id="main-content" tabIndex={-1} className="flex-1">
        {children}
      </main>
      <Footer {...footer} reduced={reduced} />
      <CartShell {...cart} />
    </div>
  );
}
