import type { Metadata } from "next";
import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import RegisterForm from "@/components/RegisterForm";
import { contact, payment, waLink } from "@/content/site";

export const metadata: Metadata = {
  title: "Retreat Registration · Tunjung",
  description: "Register for a Mind, Body and Soul Healing Retreat or a Bespoke Retreat with Tunjung in Ubud, Bali.",
  alternates: { canonical: "/register" },
};

export default function RegisterPage() {
  return (
    <>
      <Header />
      <main id="top">
        <section className="reg-hero" data-chapter="blush" aria-labelledby="reg-title">
          <div className="wrap reg-hero__grid">
            <div>
              <h1 id="reg-title" className="display rv">
                Retreat registration
              </h1>
              <p className="statement rv" style={{ "--i": 1 } as React.CSSProperties}>
                Tell us about yourself so your retreat can be prepared. A USD 500 deposit confirms your place.
              </p>
              <div className="reg-hero__actions rv" style={{ "--i": 2 } as React.CSSProperties}>
                <a className="btn" href="#register-form">
                  Start the form <span className="arrow" aria-hidden>↓</span>
                </a>
                <a
                  className="link"
                  href={waLink("Hello Tunjung, I have a question about the retreat before I register.")}
                  target="_blank"
                  rel="noopener"
                >
                  Ask on WhatsApp first
                </a>
              </div>
            </div>
            <div className="reg-hero__photo petal media rv rv-img" style={{ "--i": 1 } as React.CSSProperties}>
              <Image quality={90}
                src="/images/gallery-2.jpg"
                alt="Tunjung teaching a self-development workshop"
                fill
                sizes="(max-width: 1080px) 100vw, 70vw"
                fetchPriority="high"
                loading="eager"
              />
            </div>
          </div>
        </section>

        <section className="reg sec" data-chapter="ground">
          <div className="wrap reg__grid">
            <RegisterForm />

            <aside className="aside">
              <div className="aside__photos rv">
                <div className="leaf media">
                  <Image quality={90} src="/images/offerings.jpg" alt="Balinese canang offerings" fill sizes="(max-width: 1080px) 60vw, 30vw" />
                </div>
                <div className="leaf media">
                  <Image quality={90}
                    src="/images/gallery-3.jpg"
                    alt="Retreat guests at a water purification ceremony"
                    fill
                    sizes="(max-width: 1080px) 60vw, 30vw"
                  />
                </div>
              </div>
              <div className="aside__card aside__card--plum rv">
                <h3>Bank transfer</h3>
                <dl>
                  {payment.bank.map(([k, v]) => (
                    <div key={k} style={{ display: "contents" }}>
                      <dt>{k}</dt>
                      <dd>{v}</dd>
                    </div>
                  ))}
                  <dt>PayPal</dt>
                  <dd>{contact.paypal}</dd>
                </dl>
              </div>
              <div className="aside__card rv" style={{ "--i": 1 } as React.CSSProperties}>
                <h3>Terms</h3>
                <ul>
                  {payment.terms.map((t) => (
                    <li key={t}>
                      <span className="bullet" aria-hidden />
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
