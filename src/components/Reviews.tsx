"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { contact, reviews } from "@/content/site";
import Stars from "@/components/Stars";
import { Leaf, LotusBloom, Mandala, Sparkle, TropicalLeaves } from "@/components/Ornaments";

export default function Reviews() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const [stopped, setStopped] = useState(false);
  const reduce = useReducedMotion();
  const auto = !reduce && !stopped;
  const go = (d: number) => setI((v) => (v + d + reviews.length) % reviews.length);
  // Using the arrows hands control to the visitor: auto-play stops for good.
  const step = (d: number) => {
    setStopped(true);
    go(d);
  };

  useEffect(() => {
    if (!auto || paused) return;
    const id = window.setTimeout(() => go(1), 7000);
    return () => window.clearTimeout(id);
  }, [i, paused, auto]);

  const r = reviews[i];

  return (
    <section id="reviews" className="reviews sec screen-fit has-orn" data-chapter="lavender" aria-labelledby="reviews-title">
      <div className="decor" aria-hidden>
        <Mandala className="d-rev-mandala" />
        <Sparkle className="d-rev-spark" />
        <Leaf className="d-rev-leaf" />
        <LotusBloom className="d-rev-bloom" />
        <TropicalLeaves className="d-rev-tropic" />
      </div>
      <div className="wrap reviews__grid">
        <div className="reviews__portrait leaf media rv rv-img">
          <Image quality={90}
            src="/images/gallery-1.jpg"
            alt="Tunjung in a one-on-one guidance session"
            fill
            sizes="(max-width: 900px) 100vw, 75vw"
            style={{ objectPosition: "30% 50%" }}
          />
        </div>

        <div
          className="reviews__body"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
        >
          <h2 id="reviews-title" className="sr-only">
            Reviews
          </h2>

          <div className="reviews__stage rv" style={{ "--i": 1 } as React.CSSProperties} aria-live={auto ? "off" : "polite"}>
            <AnimatePresence mode="wait" initial={false}>
              <motion.figure
                key={i}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              >
                <blockquote className="reviews__quote">“{r.text}”</blockquote>
                <figcaption className="reviews__name">
                  {r.name} <span>· Google review</span>
                </figcaption>
              </motion.figure>
            </AnimatePresence>
          </div>

          <div className="reviews__ctrl rv" style={{ "--i": 2 } as React.CSSProperties}>
            <button className="round round--light" onClick={() => step(-1)} aria-label="Previous review">
              ←
            </button>
            <button className="round" onClick={() => step(1)} aria-label="Next review">
              →
            </button>
          </div>
          <a className="reviews__score rv" style={{ "--i": 3 } as React.CSSProperties} href={contact.googleReviews} target="_blank" rel="noopener">
            <Stars />
            <span className="link">Excellent · 215 reviews on Google</span>
          </a>
        </div>
      </div>
    </section>
  );
}
