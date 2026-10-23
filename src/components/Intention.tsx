import Image from "next/image";
import { contact, notes } from "@/content/site";
import { Leaf, LotusBloom, Sparkle } from "@/components/Ornaments";

export default function Intention() {
  return (
    <section className="intent sec has-orn" data-chapter="blush" aria-labelledby="intent-title">
      <div className="decor" aria-hidden>
        <Sparkle className="d-int-spark" />
        <Leaf className="d-int-leaf" />
        <LotusBloom className="d-int-bloom" />
      </div>
      <div className="wrap intent__grid">
        <div className="intent__photo petal media rv rv-img">
          <Image quality={90}
            src="/images/lotus.jpg"
            alt="A purple lotus, the flower Tunjung is named after"
            fill
            sizes="(max-width: 1080px) 100vw, 85vw"
            style={{ objectPosition: "18% 40%" }}
          />
        </div>
        <div>
          <h2 id="intent-title" className="display rv">
            Come with a clear intention
          </h2>
          <ol>
            {notes.map((n, i) => (
              <li key={n} className="rv" style={{ "--i": i + 1 } as React.CSSProperties}>
                <span className="bullet" aria-hidden />
                {n}
              </li>
            ))}
          </ol>
          <div className="intent__cta rv">
            <a className="btn" href="#sessions">
              See contributions
            </a>
            <a className="link" href={`mailto:${contact.email}`}>
              Ask a question first
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
