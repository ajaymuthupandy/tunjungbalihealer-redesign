"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { scrollToTarget, setLenis } from "@/lib/scroll";

export default function SmoothScroll() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const lenis = reduce
      ? null
      : new Lenis({
          autoRaf: true,
          lerp: 0.11,
          // Let scrollable panels (menus, lists) scroll natively.
          prevent: (node) => node.closest("[data-lenis-prevent]") !== null,
        });
    setLenis(lenis);

    // Every same-page hash link goes through the shared controller.
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a || a.target === "_blank") return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin || url.pathname !== location.pathname || !url.hash) return;
      if (scrollToTarget(decodeURIComponent(url.hash.slice(1)))) {
        e.preventDefault();
        e.stopPropagation();
        history.replaceState(null, "", url.hash === "#top" ? location.pathname : url.hash);
      }
    };
    document.addEventListener("click", onClick, true);

    return () => {
      document.removeEventListener("click", onClick, true);
      setLenis(null);
      lenis?.destroy();
    };
  }, []);
  return null;
}
