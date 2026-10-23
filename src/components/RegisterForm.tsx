"use client";

import { useEffect, useRef, useState } from "react";
import { contact, waLink } from "@/content/site";
import { sendForm } from "@/lib/send";

const retreats = ["Mind, Body and Soul Healing Retreat", "Bespoke Retreat"];

const questions = [
  "Do you speak English?",
  "Have you ever had an eating or exercise disorder?",
  "Do you have allergies to food, the environment or anything else?",
  "Do you use drugs?",
  "Do you smoke?",
  "Do you drink alcohol?",
  "Do you find physical activities challenging?",
  "Do you have any current or past injuries?",
  "Will you need assistance because of an injury or medical condition?",
  "Do you have special dietary requirements?",
];

type Status = "idle" | "sending" | "sent" | "fallback" | "error";

const Req = () => (
  <span className="req" aria-hidden>
    *
  </span>
);

// Sends through /api/send; if email sending isn't configured yet it opens the
// visitor's email app with the answers written out, and says so on the page.
export default function RegisterForm() {
  const programRef = useRef<HTMLSelectElement>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  // Pre-select the retreat chosen on the home page (?program=...).
  useEffect(() => {
    const p = new URLSearchParams(window.location.search).get("program");
    if (p && retreats.includes(p) && programRef.current) programRef.current.value = p;
  }, []);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(form);
    const name = String(f.get("name"));
    const email = String(f.get("email"));
    const lines = [
      `Name: ${name}`,
      `Gender: ${f.get("gender")}`,
      `Email: ${email}`,
      `Phone / WhatsApp: ${f.get("phone") || "-"}`,
      `Country: ${f.get("country") || "-"}`,
      `Retreat: ${f.get("program")}`,
      `Preferred dates: ${f.get("dates") || "-"}`,
      `Payment method: ${f.get("payment")}`,
      "",
      ...questions.map((q, i) => `${q} ${f.get(`q${i}`) ?? "-"}`),
      "",
      `Details: ${f.get("details") || "-"}`,
    ];
    const subject = `Retreat registration: ${f.get("program")} - ${name}`;
    setStatus("sending");
    const { result, message } = await sendForm({
      kind: "registration",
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
      window.location.href = `mailto:${contact.registrationEmail}?cc=${contact.email}&subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`;
    } else {
      setStatus("error");
      setError(message ?? "Something went wrong.");
    }
  };

  const note = {
    idle: "We reply with your invoice once the deposit is received.",
    sending: "Sending…",
    sent: "Thank you. Your registration has been sent; we will email your invoice and next steps.",
    fallback: "Your email app is opening with your answers ready. If nothing opens, message us on WhatsApp.",
    error: `${error} You can also register on WhatsApp.`,
  }[status];

  return (
    <form id="register-form" className="form" onSubmit={onSubmit}>
      <input className="hp" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <p className="form__hint">
        Fields marked <span className="req">*</span> are required.
      </p>
      <fieldset className="rv">
        <legend>About you</legend>
        <div className="form__row">
          <label className="f">
            <span>
              Full name <Req />
            </span>
            <input className="inp-l" name="name" required autoComplete="name" />
          </label>
          <label className="f">
            <span>
              Gender <Req />
            </span>
            <select className="inp-l" name="gender" defaultValue="" required>
              <option value="" disabled>
                Choose…
              </option>
              <option>Female</option>
              <option>Male</option>
              <option>Prefer not to say</option>
            </select>
          </label>
        </div>
        <div className="form__row">
          <label className="f">
            <span>
              Email <Req />
            </span>
            <input className="inp-l" name="email" type="email" required autoComplete="email" />
          </label>
          <label className="f">
            Phone or WhatsApp
            <input className="inp-l" name="phone" type="tel" autoComplete="tel" />
          </label>
        </div>
        <label className="f">
          Country
          <input className="inp-l" name="country" autoComplete="country-name" />
        </label>
      </fieldset>

      <fieldset className="rv">
        <legend>Your retreat</legend>
        <div className="form__row">
          <label className="f">
            <span>
              Retreat <Req />
            </span>
            <select className="inp-l" name="program" required ref={programRef} defaultValue="">
              <option value="" disabled>
                Choose a retreat
              </option>
              {retreats.map((r) => (
                <option key={r}>{r}</option>
              ))}
            </select>
          </label>
          <label className="f">
            Preferred dates
            <input className="inp-l" name="dates" placeholder="e.g. early March" />
          </label>
        </div>
        <label className="f">
          Payment method
          <select className="inp-l" name="payment" defaultValue="Bank transfer">
            <option>Bank transfer</option>
            <option>PayPal</option>
            <option>Wise transfer</option>
          </select>
        </label>
      </fieldset>

      <fieldset className="rv">
        <legend>Health and wellbeing</legend>
        <p className="form__hint">
          So the retreat can be prepared safely for you, please answer each question <Req />
        </p>
        <div className="yn">
          {questions.map((q, i) => (
            <div key={q} className="yn__row" role="radiogroup" aria-label={q} aria-required="true">
              <p>{q}</p>
              <div className="yn__opts">
                <label>
                  <input type="radio" name={`q${i}`} value="Yes" required />
                  <span>Yes</span>
                </label>
                <label>
                  <input type="radio" name={`q${i}`} value="No" />
                  <span>No</span>
                </label>
              </div>
            </div>
          ))}
        </div>
        <label className="f">
          Anything we should know
          <textarea className="inp-l" name="details" placeholder="Details for any answer above, or your intention" />
        </label>
      </fieldset>

      <div className="rv">
        <button className="btn" type="submit" disabled={status === "sending"}>
          {status === "sending" ? "Sending…" : "Send registration"} <span className="arrow" aria-hidden>→</span>
        </button>
        <p className={`small form__status${status === "sent" ? " is-ok" : ""}`} role="status" aria-live="polite">
          {note}
          {(status === "error" || status === "fallback") && (
            <>
              {" "}
              <a
                className="link"
                href={waLink("Hello Tunjung, I would like to register for a retreat.")}
                target="_blank"
                rel="noopener"
              >
                Open WhatsApp
              </a>
            </>
          )}
        </p>
      </div>
    </form>
  );
}
