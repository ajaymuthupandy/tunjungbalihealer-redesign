import type Lenis from "lenis";

// Shared scroll controller: every in-page link lands its section exactly
// under the fixed header, so only that section fills the screen.

let lenis: Lenis | null = null;

export function setLenis(instance: Lenis | null) {
  lenis = instance;
}

export const NAV_START = "tj:navstart";
export const NAV_END = "tj:navend";

export function headerHeight() {
  const el = document.querySelector<HTMLElement>(".hdr__in");
  return el ? el.offsetHeight : 0;
}

export function scrollToY(y: number) {
  if (lenis) lenis.scrollTo(Math.max(0, y), { duration: 0.9 });
  else window.scrollTo({ top: Math.max(0, y) });
}

export function scrollToTarget(id: string) {
  const el = id === "top" ? null : document.getElementById(id);
  if (id !== "top" && !el) return false;

  window.dispatchEvent(new Event(NAV_START));

  // Wait a frame so a closing mobile menu releases the page first.
  requestAnimationFrame(() => {
    const y = el ? Math.round(el.getBoundingClientRect().top + window.scrollY - headerHeight()) : 0;
    const done = () => window.dispatchEvent(new Event(NAV_END));
    if (lenis) {
      lenis.scrollTo(Math.max(0, y), {
        duration: 1.15,
        easing: (t) => 1 - Math.pow(1 - t, 4),
        lock: true,
        force: true,
        onComplete: done,
      });
    } else {
      window.scrollTo({ top: Math.max(0, y), behavior: "auto" });
      done();
    }
  });
  return true;
}
