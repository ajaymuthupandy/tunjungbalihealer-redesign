import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Healing from "@/components/Healing";
import Contributions from "@/components/Contributions";
import Intention from "@/components/Intention";
import Programs from "@/components/Programs";
import Reviews from "@/components/Reviews";
import Ubud from "@/components/Ubud";
import Story from "@/components/Story";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { contact, socials } from "@/content/site";

// Structured data so search engines understand the business and its location.
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "HealthAndBeautyBusiness",
  name: "Tunjung Bali Healer",
  description: "Spiritual guidance, energy healing, healing retreats and online workshops with Tunjung in Ubud, Bali.",
  url: "https://tunjungbalihealer.com/",
  image: "https://tunjungbalihealer.com/images/tunjung-garden.jpg",
  telephone: contact.phoneDisplay,
  email: contact.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Pertenin Body Care, Jl. Jatayu, Padang Tegal Kelod",
    addressLocality: "Ubud",
    addressRegion: "Bali",
    postalCode: "80571",
    addressCountry: "ID",
  },
  sameAs: socials.map((s) => s.href),
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Header />
      <main id="top">
        <Hero />
        <About />
        <Healing />
        <Contributions />
        <Intention />
        <Programs />
        <Reviews />
        <Ubud />
        <Story />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
