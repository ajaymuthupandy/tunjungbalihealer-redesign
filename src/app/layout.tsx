import type { Metadata, Viewport } from "next";
import { Arizonia, Montserrat } from "next/font/google";
import SmoothScroll from "@/components/SmoothScroll";
import Reveal from "@/components/Reveal";
import "./globals.css";

// Arizonia is the script of the "Tunjung" wordmark; Montserrat is the site's original text face.
const script = Arizonia({
  variable: "--font-script",
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

const sans = Montserrat({
  variable: "--font-sans",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://tunjungbalihealer.com"),
  title: "Tunjung · Balinese Seer and Healer in Ubud",
  description:
    "One-on-one spiritual guidance and energy healing with Tunjung Crystal Mandala in Ubud, Bali, plus healing retreats and online workshops.",
  icons: { icon: "/brand/lotus.png", apple: "/brand/lotus.png" },
  alternates: { canonical: "/" },
  openGraph: {
    title: "Tunjung · Balinese Seer and Healer in Ubud",
    description: "Guidance, healing, retreats and online workshops with Tunjung in Ubud, Bali.",
    images: ["/images/tunjung-garden.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#fff0ed",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${script.variable} ${sans.variable}`}>
      <head>
        {/* Marks that scripts run, so reveal styles never hide content without JS. */}
        <script
          dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }}
        />
      </head>
      <body>
        <a className="skip" href="#top">
          Skip to content
        </a>
        <SmoothScroll />
        <Reveal />
        {children}
      </body>
    </html>
  );
}
