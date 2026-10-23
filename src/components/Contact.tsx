"use client";

import Image from "next/image";
import { useState } from "react";
import { contact, socials, waLink } from "@/content/site";
import { sendForm } from "@/lib/send";

type Status = "idle" | "sending" | "sent" | "fallback" | "error";

// Sends through /api/send; if email sending isn't configured yet it opens the
// visitor's email app with the message written out, and says so on the page.
export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(form);
    const name = String(f.get("name"));
    const email = String(f.get("email"));
    const subject = `${f.get("topic")} enquiry from ${name}`;
    const lines = [String(f.get("message")), "", name, email];
    setStatus("sending");
    const { result, message } = await sendForm({
      kind: "contact",
      name,
      email,
      subject,
      lines,
      website: String(f.get("website") ?? ""),
    });
    if (result === "sent") {
      setStatus("sent");
      form.reset();
    } else if (result === "fallback") {
      setStatus("fallback");
      window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`;
    } else {
      setStatus("error");
      setError(message ?? "Something went wrong.");
    }
  };

  const note = {
    idle: "We reply by email, usually within a day.",
    sending: "Sending…",
    sent: "Thank you. Your message has been sent and Tunjung will reply by email.",
    fallback: "Your email app is opening with the message ready. If nothing opens, message us on WhatsApp.",
    error: `${error} You can also reach us on WhatsApp.`,
  }[status];

  return (
    <section id="contact" className="contact sec screen-fit" data-chapter="ground" aria-labelledby="contact-title">
      <div className="wrap contact__grid">
        <div className="coupon rv">
          <div className="coupon__top">
            <div>
              <h2 id="contact-title" className="display">
                Get in touch
              </h2>
              <div className="coupon__socials">
                {socials.map((s) => (
                  <a key={s.label} href={s.href} target="_blank" rel="noopener">
                    {s.label}
                  </a>
                ))}
              </div>
            </div>
            <div className="coupon__lines">
              <a href={waLink("Hello Tunjung,")} target="_blank" rel="noopener">
                <span className="bullet" aria-hidden />
                <strong>{contact.phoneDisplay}</strong>
              </a>
              <a href={`mailto:${contact.email}`}>
                <span className="bullet" aria-hidden />
                <strong>{contact.email}</strong>
              </a>
              <a href={contact.mapHref} target="_blank" rel="noopener">
                <span className="bullet" aria-hidden />
                <span>{contact.address}</span>
              </a>
            </div>
          </div>

          <form className="coupon__form" onSubmit={onSubmit}>
            <input className="hp" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
            <label className="sr-only" htmlFor="c-name">Your name</label>
            <input id="c-name" name="name" className="inp" placeholder="Your name" required autoComplete="name" />
            <label className="sr-only" htmlFor="c-email">Your email</label>
            <input
              id="c-email"
              name="email"
              type="email"
              className="inp"
              placeholder="Your email"
              required
              autoComplete="email"
            />
            <label className="sr-only" htmlFor="c-topic">What is it about</label>
            <select id="c-topic" name="topic" className="inp full" defaultValue="Session">
              <option>Session</option>
              <option>Retreat</option>
              <option>Online workshop</option>
              <option>Group or satsang</option>
              <option>Other</option>
            </select>
            <label className="sr-only" htmlFor="c-msg">Your message</label>
            <textarea
              id="c-msg"
              name="message"
              className="inp full"
              placeholder="Your intention, situation and the support you need"
              required
            />
            <div className="coupon__send full">
              <button className="btn btn--light" type="submit" disabled={status === "sending"}>
                {status === "sending" ? "Sending…" : "Send message"} <span className="arrow" aria-hidden>→</span>
              </button>
              <p className={`coupon__note${status === "sent" ? " is-ok" : ""}`} role="status" aria-live="polite">
                {note}
                {(status === "error" || status === "fallback") && (
                  <>
                    {" "}
                    <a href={waLink("Hello Tunjung,")} target="_blank" rel="noopener">
                      Open WhatsApp
                    </a>
                  </>
                )}
              </p>
            </div>
          </form>
        </div>

        <div className="contact__photo leaf media rv rv-img" style={{ "--i": 1 } as React.CSSProperties}>
          <Image
            quality={90}
            src="/images/mountain.jpg"
            alt="Bali's mountains rising above the jungle"
            fill
            sizes="(max-width: 900px) 100vw, 75vw"
            style={{ objectPosition: "50% 100%", transform: "scale(1.35)", transformOrigin: "50% 100%" }}
          />
        </div>
      </div>
    </section>
  );
}
