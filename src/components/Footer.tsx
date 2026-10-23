import Image from "next/image";
import Link from "next/link";
import { contact, nav, socials } from "@/content/site";
import {
  CurvedLine,
  Dots,
  Leaf,
  LotusBloom,
  Mandala,
  MiniLotus,
  PalmFrond,
  Sparkle,
  TropicalLeaves,
  Waves,
} from "@/components/Ornaments";

export default function Footer() {
  return (
    <footer className="ftr" data-chapter="blush">
      {/* ornaments live in the footer's margins, behind the content */}
      <div className="ftr__decor" aria-hidden>
        <PalmFrond className="ftr__palm ftr__palm--b" />
        <PalmFrond className="ftr__palm" />
        <CurvedLine className="ftr__curve" />
        <Mandala className="ftr__mandala" />
        <Sparkle className="ftr__spark" />
        <Sparkle className="ftr__spark ftr__spark--b" />
        <Leaf className="ftr__leaf ftr__leaf--2" tone="rose" />
        <Leaf className="ftr__leaf ftr__leaf--5" />
        <LotusBloom className="ftr__bloom" />
        <Dots className="ftr__dots" />
        <TropicalLeaves className="ftr__tropic" />
        <Waves className="ftr__waves" />
      </div>

      <div className="ftr__in">
        <div className="ftr__mark rv">
          <Leaf className="ftr__leaf ftr__leaf--mark" />
          <Image quality={90} src="/brand/lotus.png" alt="" width={230} height={230} />
          <p className="ftr__word script" aria-hidden="true">
            Tunjung
          </p>
          <span className="sr-only">Tunjung</span>
        </div>

        <div className="ftr__cols">
          <div>
            <h3>Explore</h3>
            <ul>
              {nav.map((n) => (
                <li key={n.href}>
                  <Link href={n.href}>{n.label}</Link>
                </li>
              ))}
              <li>
                <Link href="/register">Retreat registration</Link>
              </li>
            </ul>
          </div>
          <div>
            <h3>Follow</h3>
            <ul>
              {socials.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noopener">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
            <Leaf className="ftr__leaf ftr__leaf--col" />
          </div>
          <div>
            <h3>Newsletter</h3>
            <p>New retreat dates, workshops and offers, by email.</p>
            <a className="btn ftr__sub" href={contact.newsletter} target="_blank" rel="noopener">
              Subscribe <span className="arrow" aria-hidden>→</span>
            </a>
            <Leaf className="ftr__leaf ftr__leaf--col ftr__leaf--col2" tone="rose" />
          </div>
          <div>
            <h3>Visit</h3>
            <p>{contact.address}</p>
            <ul>
              <li>
                <a href={contact.phoneHref}>{contact.phoneDisplay}</a>
              </li>
              <li>
                <a href={`mailto:${contact.email}`}>{contact.email}</a>
              </li>
            </ul>
            <Leaf className="ftr__leaf ftr__leaf--col ftr__leaf--col3" />
          </div>
        </div>

        <div className="ftr__divider" aria-hidden>
          <span />
          <MiniLotus className="ftr__mini" />
          <span />
        </div>

        <div className="ftr__base">
          <span>© Tunjung Spirit. All rights reserved.</span>
          <a className="link" href="#top">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
