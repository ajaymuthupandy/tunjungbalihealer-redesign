"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { sessionLengths, waLink, type Focus } from "@/content/site";
import { Mandala, Sparkle, TropicalLeaves } from "@/components/Ornaments";

const focuses: Focus[] = ["Healing", "Guidance", "Both"];
const idr = (n: number) => `IDR ${String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ".")}`;

export default function Contributions() {
  const [focus, setFocus] = useState<Focus>("Healing");
  const [minutes, setMinutes] = useState(60);

  const pickFocus = (f: Focus) => {
    setFocus(f);
    // A combined session needs at least an hour.
    if (f === "Both" && minutes === 30) setMinutes(60);
  };

  const price = sessionLengths.find((s) => s.minutes === minutes)!.idr;
  const label = focus === "Both" ? "healing and guidance" : focus.toLowerCase();
  const message = `Hello Tunjung, I would like to book a ${minutes}-minute ${label} session in Ubud (${idr(price)}). Which dates are available?`;

  return (
    <section id="sessions" className="fields" data-chapter="split" aria-label="Session contributions">
      <div className="field field--plum has-orn">
        <div className="decor" aria-hidden>
          <Mandala className="d-ses-mandala" />
        </div>
        <h2 className="display rv">Sessions in Ubud</h2>
        <p className="field__lead rv" style={{ "--i": 1 } as React.CSSProperties}>
          Choose your focus and length to see the contribution, then request a time.
        </p>

        <div className="choice rv" style={{ "--i": 2 } as React.CSSProperties}>
          <span className="choice__label" id="focus-label">Focus</span>
          <div className="seg" role="group" aria-labelledby="focus-label">
            {focuses.map((f) => (
              <button key={f} aria-pressed={focus === f} onClick={() => pickFocus(f)}>
                {f === "Both" ? "Healing + guidance" : f}
              </button>
            ))}
          </div>
        </div>

        <div className="choice rv" style={{ "--i": 3 } as React.CSSProperties}>
          <span className="choice__label" id="length-label">Length</span>
          <div className="seg" role="group" aria-labelledby="length-label">
            {sessionLengths.map((s) => (
              <button
                key={s.minutes}
                aria-pressed={minutes === s.minutes}
                disabled={focus === "Both" && s.minutes === 30}
                onClick={() => setMinutes(s.minutes)}
              >
                {s.minutes < 60 ? `${s.minutes} min` : `${s.minutes / 60} hr`}
              </button>
            ))}
          </div>
        </div>

        <div className="price rv" style={{ "--i": 4 } as React.CSSProperties}>
          <div className="price__fig" aria-live="polite">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span
                key={price}
                style={{ display: "inline-block" }}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -24 }}
                transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
              >
                {idr(price)}
              </motion.span>
            </AnimatePresence>
            <small>Longer sessions are charged by the time used.</small>
          </div>
          <a className="btn btn--light" href={waLink(message)} target="_blank" rel="noopener">
            Request on WhatsApp <span className="arrow" aria-hidden>→</span>
          </a>
        </div>
      </div>

      <div className="field field--teal has-orn">
        <div className="decor" aria-hidden>
          <Sparkle className="d-ses-spark" />
          <TropicalLeaves className="d-ses-tropic" />
        </div>
        <h2 className="display rv">Online</h2>
        <p className="field__lead rv" style={{ "--i": 1 } as React.CSSProperties}>
          Guidance or healing wherever you are, by video call.
        </p>
        <ul className="field__list rv" style={{ "--i": 2 } as React.CSSProperties}>
          <li>
            <span className="bullet" aria-hidden />
            Minimum 15 minutes, with a US$38 deposit.
          </li>
          <li>
            <span className="bullet" aria-hidden />
            The balance is paid by PayPal right after the session.
          </li>
          <li>
            <span className="bullet" aria-hidden />
            Groups and satsang in Bali: IDR 5.000.000 up to 60 minutes for ten people.
          </li>
        </ul>
        <div className="price rv" style={{ "--i": 3 } as React.CSSProperties}>
          <div className="price__fig">
            US$2.5
            <small>per minute</small>
          </div>
          <a
            className="btn btn--light"
            href={waLink("Hello Tunjung, I would like to book an online session.")}
            target="_blank"
            rel="noopener"
          >
            Book online <span className="arrow" aria-hidden>→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
