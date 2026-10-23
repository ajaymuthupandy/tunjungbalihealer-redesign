"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { programs, type Program } from "@/content/site";
import { Leaf, LotusBloom, TropicalLeaves, Twinkle } from "@/components/Ornaments";

function Row({
  p,
  open,
  onToggle,
  onHover,
}: {
  p: Program;
  open: boolean;
  onToggle: () => void;
  onHover: () => void;
}) {
  const external = p.cta.href.startsWith("http");
  return (
    <li className={`prow${open ? " is-open" : ""}`} onMouseEnter={onHover} onFocus={onHover}>
      <button className="prow__btn" aria-expanded={open} aria-controls={`panel-${p.id}`} onClick={onToggle}>
        <span className="prow__icon" aria-hidden>
          +
        </span>
        <span className="prow__text">
          <span className="prow__title">{p.title}</span>
          <span className="prow__meta">{p.meta}</span>
        </span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={`panel-${p.id}`}
            className="prow__panel"
            role="region"
            aria-label={p.title}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="prow__inner">
              <div className="prow__img-inline leaf media">
                <Image quality={90} src={p.image} alt={p.alt} fill sizes="100vw" />
              </div>
              <div className="prow__lead">
                <p>{p.summary}</p>
                {external ? (
                  <a className="btn" href={p.cta.href} target="_blank" rel="noopener">
                    {p.cta.label} <span className="arrow" aria-hidden>→</span>
                  </a>
                ) : (
                  <Link className="btn" href={p.cta.href}>
                    {p.cta.label} <span className="arrow" aria-hidden>→</span>
                  </Link>
                )}
              </div>
              {p.includes && p.agenda && (
                <div className="prow__cols">
                  <div>
                    <h5>Included</h5>
                    <ul>
                      {p.includes.map((x) => (
                        <li key={x}>{x}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h5>Day by day</h5>
                    <dl className="prow__days">
                      {p.agenda.map((d) => (
                        <div key={d.day}>
                          <dt>{d.day}</dt>
                          <dd>{d.items.join(" · ")}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  );
}

export default function Programs() {
  const [hover, setHover] = useState(programs[0].id);
  const [open, setOpen] = useState<string | null>(null);

  const toggle = (id: string) => {
    setOpen((cur) => (cur === id ? null : id));
    setHover(id);
  };

  return (
    <section id="programs" className="programs sec screen-fit has-orn" data-chapter="ground" aria-labelledby="programs-title">
      <div className="decor" aria-hidden>
        <Twinkle className="d-prog-twinkle" />
        <Leaf className="d-prog-leaf" tone="rose" />
        <LotusBloom className="d-prog-bloom" />
        <TropicalLeaves className="d-prog-tropic" />
      </div>
      <div className="wrap">
        <div className="programs__head">
          <h2 id="programs-title" className="display rv">
            Retreats &amp; Workshops
          </h2>
          <p className="rv" style={{ "--i": 1 } as React.CSSProperties}>
            Workshops last a few hours. Retreats run three to seven days in Ubud, in small and large groups.
          </p>
        </div>

        <div className="programs__grid">
          <ul className="rows rv" style={{ "--i": 2 } as React.CSSProperties}>
            {programs.map((p) => (
              <Row key={p.id} p={p} open={open === p.id} onToggle={() => toggle(p.id)} onHover={() => setHover(p.id)} />
            ))}
          </ul>

          <div className="preview leaf media" aria-hidden>
            {programs.map((p) => (
              <div key={p.id} className={`slide${hover === p.id ? " is-on" : ""}`}>
                <Image quality={90} src={p.image} alt="" fill sizes="(max-width: 900px) 100vw, 64vw" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
