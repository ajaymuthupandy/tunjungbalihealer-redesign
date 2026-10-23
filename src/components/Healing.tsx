import Image from "next/image";
import { modalities, supports } from "@/content/site";
import { Leaf, TropicalLeaves, Twinkle } from "@/components/Ornaments";

export default function Healing() {
  return (
    <section id="healing" className="healing sec screen-fit has-orn" data-chapter="lavender" aria-labelledby="healing-title">
      <div className="decor" aria-hidden>
        <TropicalLeaves className="d-heal-tropic" />
        <Leaf className="d-heal-leaf1" />
        <Leaf className="d-heal-leaf2" tone="rose" />
        <Twinkle className="d-heal-twinkle" />
      </div>
      <div className="wrap healing__grid">
        <div className="healing__aside">
          <div>
            <h2 id="healing-title" className="display rv">
              Guidance &amp; Healing
            </h2>
            <p className="statement rv" style={{ "--i": 1 } as React.CSSProperties}>
              Each session follows the visions of her third eye.
            </p>
          </div>
          <div className="healing__photo leaf media rv rv-img" style={{ "--i": 2 } as React.CSSProperties}>
            <Image quality={90}
              src="/images/flower.jpg"
              alt="A marigold offering on a wooden table"
              fill
              sizes="(max-width: 1080px) 100vw, 45vw"
            />
          </div>
        </div>

        <div>
          <div className="healing__list-head rv">
            <h3>Her modalities</h3>
            <span>{modalities.length} ways she works</span>
          </div>
          <ul className="mods">
            {modalities.map((m, i) => (
              <li key={m.name} className="mod rv" style={{ "--i": i % 2 } as React.CSSProperties}>
                <span className="bullet" aria-hidden />
                <h4>{m.name}</h4>
                <p>{m.text}</p>
              </li>
            ))}
          </ul>
          <div className="supports rv">
            <h3>In support of</h3>
            <ul>
              {supports.map((s) => (
                <li key={s}>
                  <span className="bullet" aria-hidden />
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
