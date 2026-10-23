"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { aboutTabs, waLink } from "@/content/site";
import { Leaf, Mandala } from "@/components/Ornaments";

export default function About() {
  const [tab, setTab] = useState(0);

  return (
    <section id="about" className="about sec screen-fit has-orn" data-chapter="ground" aria-labelledby="about-title">
      <div className="decor" aria-hidden>
        <Mandala className="d-about-mandala" />
        <Leaf className="d-about-leaf" tone="rose" />
      </div>
      <div className="wrap about__grid">
        <div className="about__photo leaf media rv rv-img">
          <Image quality={90}
            src="/images/tunjung-portrait.jpg"
            alt="Tunjung kneeling on the grass beside the rice fields of Ubud"
            fill
            sizes="(max-width: 900px) 100vw, 45vw"
            style={{ objectPosition: "50% 30%" }}
          />
        </div>

        <div className="about__body">
          <div>
            <div className="tabs rv" role="tablist" aria-label="Who Tunjung is">
              {aboutTabs.map((t, i) => (
                <button
                  key={t.key}
                  role="tab"
                  id={`tab-${t.key}`}
                  aria-selected={tab === i}
                  aria-controls="about-panel"
                  onClick={() => setTab(i)}
                >
                  {t.key}
                </button>
              ))}
            </div>
            <h2 id="about-title" className="display about__title rv" style={{ "--i": 1 } as React.CSSProperties}>
              Tunjung Crystal Mandala
            </h2>
            <div
              id="about-panel"
              role="tabpanel"
              aria-labelledby={`tab-${aboutTabs[tab].key}`}
              className="about__text statement rv"
              style={{ "--i": 2 } as React.CSSProperties}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.p
                  key={tab}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                >
                  {aboutTabs[tab].text}
                </motion.p>
              </AnimatePresence>
            </div>
            <div className="about__facts rv" style={{ "--i": 3 } as React.CSSProperties}>
              <div>
                <strong>Ubud</strong>
                <span>Her healing room in Bali</span>
              </div>
              <div>
                <strong>9</strong>
                <span>Ways of healing</span>
              </div>
              <div>
                <strong>215</strong>
                <span>Google reviews</span>
              </div>
            </div>
          </div>

          <div className="cells rv" style={{ "--i": 4 } as React.CSSProperties}>
            <a
              className="btn"
              href={waLink("Hello Tunjung, I would like to book a guidance or healing session.")}
              target="_blank"
              rel="noopener"
            >
              Book a session <span className="arrow" aria-hidden>→</span>
            </a>
            <a className="btn btn--light" href="#story">
              Her story <span className="arrow" aria-hidden>→</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
