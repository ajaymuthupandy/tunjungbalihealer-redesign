"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import { gallery, socials } from "@/content/site";
import { Leaf, Sparkle } from "@/components/Ornaments";
import PlayPause from "@/components/PlayPause";
import { headerHeight, scrollToY } from "@/lib/scroll";

export default function Ubud() {
  const [i, setI] = useState(0);
  const [stopped, setStopped] = useState(false);
  const reduce = useReducedMotion();
  const frame = useRef<HTMLButtonElement>(null);
  const youtube = socials.find((s) => s.label === "YouTube")!.href;

  useEffect(() => {
    if (reduce || stopped) return;
    const id = window.setTimeout(() => {
      if (!document.hidden) setI((v) => (v + 1) % gallery.length);
    }, 3600);
    return () => window.clearTimeout(id);
  }, [i, reduce, stopped]);

  // On phones the photo sits below the captions: bring it into view when a caption is chosen.
  const choose = (n: number) => {
    setI(n);
    setStopped(true);
    const el = frame.current;
    if (!el || window.innerWidth > 1080) return;
    const r = el.getBoundingClientRect();
    if (r.top < headerHeight() || r.bottom > window.innerHeight) {
      scrollToY(window.scrollY + r.top - headerHeight() - 16);
    }
  };

  return (
    <section className="ubud sec has-orn" data-chapter="ground" aria-labelledby="ubud-title">
      <div className="decor" aria-hidden>
        <Sparkle className="d-ubud-spark" />
        <Leaf className="d-ubud-leaf1" />
        <Leaf className="d-ubud-leaf2" tone="rose" />
      </div>
      <div className="wrap ubud__grid">
        <div>
          <h2 id="ubud-title" className="display rv">
            Ubud, Bali
          </h2>
          <p className="statement rv" style={{ "--i": 1 } as React.CSSProperties}>
            A serene place with sacred energy for yoga, healing and spiritual growth.
          </p>
          <div className="captions rv" style={{ "--i": 2 } as React.CSSProperties} role="group" aria-label="Retreat moments">
            {gallery.map((g, n) => (
              <button key={g.src} aria-current={n === i} onClick={() => choose(n)}>
                <span className="bullet" aria-hidden />
                {g.caption}
              </button>
            ))}
          </div>
          <div className="ubud__actions rv" style={{ "--i": 3 } as React.CSSProperties}>
            <a className="btn" href={youtube} target="_blank" rel="noopener">
              Watch on YouTube <span className="arrow" aria-hidden>→</span>
            </a>
            {!reduce && (
              <PlayPause
                className="round round--lav"
                paused={stopped}
                onToggle={() => setStopped((v) => !v)}
                label="gallery"
              />
            )}
          </div>
        </div>

        <button
          ref={frame}
          className="ubud__frame leaf media rv"
          style={{ "--i": 1 } as React.CSSProperties}
          onClick={() => setI((v) => (v + 1) % gallery.length)}
          aria-label={`${gallery[i].caption}. Show next photograph`}
        >
          {gallery.map((g, n) => (
            <span key={g.src} className={`slide${n === i ? " is-on" : ""}`}>
              <Image quality={90} src={g.src} alt="" fill sizes="(max-width: 1080px) 100vw, 64vw" />
            </span>
          ))}
        </button>
      </div>
    </section>
  );
}
