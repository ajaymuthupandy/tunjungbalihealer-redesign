"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { heroSlides, waLink } from "@/content/site";
import Stars from "@/components/Stars";
import PlayPause from "@/components/PlayPause";
import { Leaf, Sparkle } from "@/components/Ornaments";

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const petalY = useTransform(scrollYProgress, [0, 1], ["0%", "-14%"]);
  const leafA = useTransform(scrollYProgress, [0, 1], [0, -140]);
  const leafB = useTransform(scrollYProgress, [0, 1], [0, 90]);

  useEffect(() => {
    if (reduce || paused) return;
    const id = window.setInterval(() => {
      if (!document.hidden) setActive((i) => (i + 1) % heroSlides.length);
    }, 5600);
    return () => window.clearInterval(id);
  }, [reduce, paused, active]);

  return (
    <section ref={ref} className="hero" data-chapter="blush" aria-label="Introduction">
      <div className="decor" aria-hidden>
        <Leaf className="d-hero-leaf1" />
        <Leaf className="d-hero-leaf2" tone="rose" />
        <Sparkle className="d-hero-spark" />
      </div>
      <div className="wrap hero__grid">
        <div>
          <h1 className="hero__name script load" style={{ "--i": 0 } as React.CSSProperties}>
            Tunjung
          </h1>
          <p className="hero__line load" style={{ "--i": 1 } as React.CSSProperties}>
            Balinese seer and healer in Ubud
          </p>
          <p className="hero__sub load" style={{ "--i": 2 } as React.CSSProperties}>
            One-on-one guidance and energy healing, healing retreats and online workshops, guided by the
            sight she was born with.
          </p>
          <div className="hero__actions load" style={{ "--i": 3 } as React.CSSProperties}>
            <a
              className="btn"
              href={waLink("Hello Tunjung, I would like to book a session.")}
              target="_blank"
              rel="noopener"
            >
              Book a session <span className="arrow" aria-hidden>→</span>
            </a>
            <a className="link" href="#programs">
              Explore retreats
            </a>
          </div>
          <p className="hero__proof load" style={{ "--i": 4 } as React.CSSProperties}>
            <Stars />
            Rated excellent from 215 Google reviews
          </p>
        </div>
      </div>

      <div className="hero__art">
        <motion.div className="hero__leaf hero__leaf--a" style={{ y: reduce ? 0 : leafA }}>
          <div className="hero__leaf-in" />
        </motion.div>
        <motion.div className="hero__leaf hero__leaf--b" style={{ y: reduce ? 0 : leafB }}>
          <div className="hero__leaf-in" />
        </motion.div>
        <motion.div className="hero__petal" style={{ y: reduce ? 0 : petalY }}>
          <div className="hero__petal-in petal media">
            {heroSlides.map((s, i) => (
              <motion.div
                key={s.src}
                className="slide"
                initial={false}
                animate={{ opacity: i === active ? 1 : 0, scale: i === active ? 1 : 1.08 }}
                transition={{ opacity: { duration: 1.2, ease: "easeInOut" }, scale: { duration: 7, ease: "linear" } }}
              >
                <Image quality={90}
                  src={s.src}
                  alt={s.alt}
                  fill
                  sizes="(max-width: 900px) 220vw, 100vw"
                  fetchPriority={i === 0 ? "high" : "auto"}
                  loading={i === 0 ? "eager" : "lazy"}
                  style={{ objectPosition: i === 0 ? "50% 30%" : "50% 50%" }}
                />
              </motion.div>
            ))}
          </div>
        </motion.div>
        <div className="hero__dots" role="group" aria-label="Choose photograph">
          {heroSlides.map((s, i) => (
            <button
              key={s.src}
              aria-label={`Show photograph ${i + 1}`}
              aria-current={i === active}
              onClick={() => setActive(i)}
            >
              <span />
            </button>
          ))}
          {!reduce && (
            <PlayPause
              className="hero__play"
              paused={paused}
              onToggle={() => setPaused((p) => !p)}
              label="slideshow"
            />
          )}
        </div>
      </div>
    </section>
  );
}
