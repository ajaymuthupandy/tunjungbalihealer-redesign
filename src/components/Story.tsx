import Image from "next/image";
import { poem, team, waLink } from "@/content/site";
import { Mandala, Sparkle } from "@/components/Ornaments";

export default function Story() {
  return (
    <section id="story" className="story" data-chapter="deep" aria-labelledby="story-title">
      <div className="story__panel has-orn">
        <div className="decor" aria-hidden>
          <Sparkle className="d-story-spark" />
        </div>
        <div className="wrap story__grid">
          <div className="story__left">
            <div className="story__photo petal media rv rv-img">
              <Image quality={90}
                src="/images/masceti-flowers.jpg"
                alt="Tunjung casting flower petals into the sea as an offering"
                fill
                sizes="(max-width: 1080px) 100vw, 64vw"
                style={{ objectPosition: "38% 50%" }}
              />
            </div>
          </div>

          <div className="story__mid">
            <Mandala className="d-story-mandala" />
            <h2 id="story-title" className="display rv">
              Love is her offering
            </h2>
            <blockquote className="story__poem rv" style={{ "--i": 1 } as React.CSSProperties}>
              {poem.map((line) => (
                <p key={line}>{line}</p>
              ))}
              <cite className="script">Tunjung</cite>
            </blockquote>
          </div>

          <div className="story__right">
            <div className="story__block rv">
              <h3>Learning to be free</h3>
              <p>
                Her programs return you to yourself: acceptance, forgiveness and gratitude for every moment. Healing
                sessions are one-on-one in her healing room in Ubud.
              </p>
            </div>
            <div className="story__block rv" style={{ "--i": 1 } as React.CSSProperties}>
              <h3>Giving back</h3>
              <p>Free classes and sessions for Balinese, Indonesian and international groups.</p>
            </div>
            <div className="story__block rv" style={{ "--i": 2 } as React.CSSProperties}>
              <h3>Walking alongside her</h3>
              <ul className="team">
                {team.map((t) => (
                  <li key={t.name}>
                    <span className="leaf media">
                      <Image quality={90} src={t.image} alt={t.name} fill sizes="76px" />
                    </span>
                    <span>
                      <strong>{t.name}</strong>
                      <span>{t.role}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rv" style={{ "--i": 3 } as React.CSSProperties}>
              <a
                className="btn btn--light"
                href={waLink("Hello Tunjung, I would like to book a session.")}
                target="_blank"
                rel="noopener"
              >
                Book a session <span className="arrow" aria-hidden>→</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
