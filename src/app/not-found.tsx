import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Leaf, Sparkle } from "@/components/Ornaments";

export default function NotFound() {
  return (
    <>
      <Header />
      <main id="top">
        <section className="nf has-orn" data-chapter="blush" aria-labelledby="nf-title">
          <div className="decor" aria-hidden>
            <Sparkle className="d-nf-spark" />
            <Leaf className="d-nf-leaf" tone="rose" />
          </div>
          <div className="wrap nf__in">
            <h1 id="nf-title" className="display">
              This path has drifted
            </h1>
            <p className="statement">The page you were looking for isn’t here, but everything Tunjung offers is one step away.</p>
            <div className="nf__links">
              <Link className="btn" href="/">
                Back to home <span className="arrow" aria-hidden>→</span>
              </Link>
              <Link className="link" href="/#healing">
                Guidance &amp; healing
              </Link>
              <Link className="link" href="/#programs">
                Retreats &amp; workshops
              </Link>
              <Link className="link" href="/register">
                Retreat registration
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
