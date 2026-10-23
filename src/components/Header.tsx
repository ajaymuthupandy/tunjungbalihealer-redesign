"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { nav, socials, contact, waLink } from "@/content/site";
import { NAV_END, NAV_START, headerHeight } from "@/lib/scroll";

// The header takes the colour of the section beneath it, so a section reached
// from the menu reads as one uninterrupted field with the bar above it.
const chapters: Record<string, { bg: string; dark: boolean }> = {
  blush: { bg: "var(--blush)", dark: false },
  ground: { bg: "var(--ground)", dark: false },
  lavender: { bg: "var(--lavender)", dark: false },
  plum: { bg: "var(--plum)", dark: true },
  deep: { bg: "var(--deep)", dark: true },
  // the two contribution fields meet at a hard edge at 7/12 of the width
  split: { bg: "linear-gradient(90deg, var(--plum) 58.333%, var(--teal-deep) 58.333%)", dark: true }, // taste-skill-ignore: two flat fields with a hard edge, no blend
};

export default function Header() {
  const [chapter, setChapter] = useState("blush");
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const last = useRef(0);
  const navigating = useRef(false);

  useEffect(() => {
    const sections = () => Array.from(document.querySelectorAll<HTMLElement>("[data-chapter]"));
    const onScroll = () => {
      const y = window.scrollY;
      const probe = headerHeight() + 1;
      const under = sections().find((s) => {
        const r = s.getBoundingClientRect();
        return r.top <= probe && r.bottom > probe;
      });
      let name = under?.dataset.chapter ?? "ground";
      if (name === "split" && window.innerWidth <= 900) {
        // stacked on phones: take whichever field is under the bar
        const teal = under!.querySelector<HTMLElement>(".field--teal")!.getBoundingClientRect();
        name = teal.top <= probe ? "teal" : "plum";
      }
      setChapter(name);

      if (!navigating.current) {
        if (y > 480 && y > last.current + 4) setHidden(true);
        else if (y < last.current - 4 || y <= 480) setHidden(false);
      }
      last.current = y;
    };

    const onNavStart = () => {
      navigating.current = true;
      setHidden(false);
      setOpen(false);
    };
    const onNavEnd = () => {
      navigating.current = false;
      last.current = window.scrollY;
      onScroll();
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    window.addEventListener(NAV_START, onNavStart);
    window.addEventListener(NAV_END, onNavEnd);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener(NAV_START, onNavStart);
      window.removeEventListener(NAV_END, onNavEnd);
    };
  }, []);

  // The menu belongs to phone widths: close it if the window grows past them
  // (rotating a tablet, resizing a desktop window), where its button is hidden.
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 901px)");
    const onChange = () => mq.matches && setOpen(false);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const tone = open ? chapters.plum : chapters[chapter] ?? (chapter === "teal" ? { bg: "var(--teal-deep)", dark: true } : chapters.ground);

  return (
    <>
      <header
        className={`hdr${hidden && !open ? " is-hidden" : ""}${tone.dark ? " is-dark" : ""}`}
        style={{ background: tone.bg }}
      >
        <div className="wrap hdr__in">
          <Link href="/#top" className="hdr__brand" aria-label="Tunjung, home">
            <Image src="/brand/lotus.png" alt="" width={40} height={40} preload quality={90} />
            <Image src="/brand/tunjung-wordmark.png" alt="Tunjung" width={104} height={35} quality={90} />
          </Link>
          <nav className="hdr__nav" aria-label="Main">
            {nav.map((item) => (
              <Link key={item.href} href={item.href}>
                {item.label}
              </Link>
            ))}
          </nav>
          <a
            className={`btn hdr__cta${tone.dark ? " btn--light" : ""}`}
            href={waLink("Hello Tunjung, I would like to book a session.")}
            target="_blank"
            rel="noopener"
          >
            Book a session
          </a>
          <button
            className="hdr__toggle"
            aria-expanded={open}
            aria-controls="menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <span />
          </button>
        </div>
      </header>

      <div id="menu" className="menu" data-open={open} data-lenis-prevent>
        <nav aria-label="Mobile">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className="script" onClick={() => setOpen(false)}>
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="menu__foot">
          <a href={waLink("Hello Tunjung, I would like to book a session.")} target="_blank" rel="noopener">
            WhatsApp
          </a>
          <a href={`mailto:${contact.email}`}>Email</a>
          {socials.map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="noopener">
              {s.label}
            </a>
          ))}
        </div>
      </div>
    </>
  );
}
