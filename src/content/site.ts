// All copy for the site lives here, condensed from tunjungbalihealer.com.

export const contact = {
  phoneDisplay: "+62 813 3834 3381",
  phoneHref: "tel:+6281338343381",
  whatsapp: "6281338343381",
  email: "tunjungspirit@gmail.com",
  registrationEmail: "info@tunjungbalihealer.com",
  paypal: "kaivalyamyspirit@gmail.com",
  address: "Pertenin Body Care, Jl. Jatayu, Padang Tegal Kelod, Ubud, Gianyar, Bali 80571",
  mapHref:
    "https://www.google.com/maps/search/?api=1&query=Pertenin+Body+Care+Jl.+Jatayu+Padang+Tegal+Kelod+Ubud+Bali",
  newsletter: "http://eepurl.com/cK2kwf",
  googleReviews:
    "https://www.google.com/search?q=Tunjung+Bali+Healer+Ubud+reviews",
};

export const socials = [
  { label: "Instagram", href: "https://www.instagram.com/tunjungspirit/" },
  { label: "Facebook", href: "https://www.facebook.com/TunjungSpirit/" },
  { label: "TikTok", href: "https://www.tiktok.com/@tunjung.spirit" },
  { label: "YouTube", href: "https://www.youtube.com/@tunjungspirit6468" },
];

export function waLink(message: string) {
  return `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const nav = [
  { label: "About", href: "/#about" },
  { label: "Healing", href: "/#healing" },
  { label: "Sessions", href: "/#sessions" },
  { label: "Retreats", href: "/#programs" },
  { label: "Reviews", href: "/#reviews" },
  { label: "Contact", href: "/#contact" },
];

export const heroSlides = [
  { src: "/images/tunjung-garden.jpg", alt: "Tunjung standing on a garden path in Ubud" },
  { src: "/images/hero-1.jpg", alt: "Tunjung in quiet meditation among jungle leaves" },
  { src: "/images/hero-2.jpg", alt: "A circle of women in prayer during a retreat ceremony" },
  { src: "/images/hero-3.jpg", alt: "Retreat guests meditating in an open Balinese pavilion" },
  { src: "/images/hero-4.jpg", alt: "Hands placing written intention cards on a wooden table" },
];

export const aboutTabs = [
  {
    key: "Seer",
    text: "Born in Bali with the gift of sight, she reads your energy through her third eye, a crystal ball or tarot.",
  },
  {
    key: "Healer",
    text: "Pranic Healing, Cranio Sacral Therapy, Chakra Balancing and Psychic Surgery, combined for what you need.",
  },
  {
    key: "Teacher",
    text: "Creator of The Art of Letting Go, teaching retreats and circles in Ubud and online.",
  },
];

export const modalities = [
  { name: "Crystal Ball Guidance", text: "Clarity on life choices and where you feel stuck." },
  { name: "Hands-on Healing", text: "Bonds life-force energy to restore your balance." },
  { name: "Pranic Healing", text: "Uses prana to harmonise the body's energy." },
  { name: "Chakra Balancing", text: "Rebalances body, emotion, thought and behaviour." },
  { name: "Crystal Healing", text: "Gentle resonance for mind, body and spirit." },
  { name: "Light & Colour Healing", text: "Light and colour frequencies to restore balance." },
  { name: "Medical Intuitive", text: "Sees the cause of physical or emotional pain." },
  { name: "Psychic Surgery", text: "Painless bare-hand release of energy blockages." },
  { name: "Cranio Sacral Therapy", text: "Gentle touch that releases trauma and stress." },
];

export const supports = [
  "Stress relief",
  "Shallow breathing",
  "Emotional stress",
  "Body balance",
  "Muscle aches",
  "Trauma relief",
  "Nervous system",
  "Spiritual growth",
];

export type Focus = "Healing" | "Guidance" | "Both";
export const sessionLengths = [
  { minutes: 30, idr: 750000 },
  { minutes: 60, idr: 1350000 },
  { minutes: 90, idr: 1850000 },
  { minutes: 120, idr: 2500000 },
];

export const notes = [
  "Tunjung is direct and clear, and English is not her first language. Come when you are ready.",
  "She is not a fortune teller. She guides you to see how you can change your own life.",
  "Guidance is for confusion and growth. Healing clears the energetic, physical, mental and emotional.",
  "Recording is allowed for personal reflection only, with her permission at the start.",
];

export type Program = {
  id: string;
  title: string;
  kind: "Retreat" | "Online";
  meta: string;
  image: string;
  alt: string;
  summary: string;
  includes?: string[];
  agenda?: { day: string; items: string[] }[];
  cta: { label: string; href: string };
};

const retreatAgenda = [
  {
    day: "Day one",
    items: ["Ice-breaking and overview", "Self-recognising meditation", "Sound healing meditation", "Self-process journaling"],
  },
  {
    day: "Day two",
    items: ["Pranayama and yoga", "Water purification", "Self-love workshop and Q&A", "Evening guided meditation", "Private tarot reading"],
  },
  {
    day: "Day three",
    items: ["Yoga and pranayama", "Reflection on the changes", "Salt therapy meditation", "Farewell lunch and love letters"],
  },
];

const workshopCta = (title: string) => ({
  label: "Reserve a place",
  href: waLink(`Hello Tunjung, I would like to join the online workshop "${title}".`),
});

export const programs: Program[] = [
  {
    id: "mind-body-soul",
    title: "Mind, Body & Soul Retreat",
    kind: "Retreat",
    meta: "7 days in Bali · USD 3,500",
    image: "/images/offerings.jpg",
    alt: "Balinese canang offerings with flowers and incense",
    summary:
      "Tunjung's signature retreat. Release fear, worry, guilt, trauma and attachment, and return to an open heart, freedom and self-contentment.",
    includes: [
      "Seven days, six nights in a private room",
      "Breakfast, lunch and dinner",
      "Morning pranayama and yoga",
      "Self-development workshops",
      "Daily guided meditation with Tunjung",
      "Water purification ceremony",
      "Sound healing and salt therapy",
    ],
    agenda: retreatAgenda,
    cta: { label: "Register", href: "/register?program=Mind%2C%20Body%20and%20Soul%20Healing%20Retreat" },
  },
  {
    id: "bespoke",
    title: "Bespoke Retreat",
    kind: "Retreat",
    meta: "3 or 7 days · priced to design",
    image: "/images/retreat-header.jpg",
    alt: "A woman raising her arms on a jungle bridge at dawn",
    summary:
      "A private retreat for you alone or your group, built on The Art of Letting Go: acceptance, forgiveness, trust and self-love.",
    includes: [
      "Three or seven days, private room or your own stay",
      "All meals provided",
      "Morning pranayama and yoga",
      "Self-love workshop with Tunjung",
      "Water purification and sound healing",
      "Salt therapy and daily meditation",
    ],
    agenda: retreatAgenda,
    cta: { label: "Register", href: "/register?program=Bespoke%20Retreat" },
  },
  {
    id: "letting-go",
    title: "The Art of Letting Go",
    kind: "Online",
    meta: "Online · 2 hours · US$65",
    image: "/images/ow-the-art-of-letting-go.jpg",
    alt: "The Art of Letting Go online workshop",
    summary: "Live abundantly by letting go of what no longer serves you, and find the clarity you have been looking for.",
    cta: workshopCta("The Art of Letting Go"),
  },
  {
    id: "rebuild",
    title: "Rebuild Your Life",
    kind: "Online",
    meta: "Online · 2 hours · US$65",
    image: "/images/ow-sr-simple-real-steps-to-rebuild-your-life.jpg",
    alt: "Simple real steps to rebuild your life workshop",
    summary: "Subconscious reprogramming. Find the blockages that keep you looping and rewrite the beliefs behind them.",
    cta: workshopCta("Simple Real Steps to Rebuild Your Life"),
  },
  {
    id: "true-love",
    title: "Find Your True Love",
    kind: "Online",
    meta: "Online · 2 hours · US$65",
    image: "/images/ow-find-your-true-love.jpg",
    alt: "Find your true love workshop",
    summary: "Clear the heartbreak and relationship trauma that stand between you and the best version of your partner.",
    cta: workshopCta("Find Your True Love"),
  },
  {
    id: "third-eye",
    title: "Third Eye",
    kind: "Online",
    meta: "Online · 2 hours · US$65",
    image: "/images/ow-third-eye.jpg",
    alt: "Third eye workshop",
    summary: "The foundations of your inner eye, and how to use it for clearer choices and a new way of seeing.",
    cta: workshopCta("Third Eye"),
  },
  {
    id: "self-love-talk",
    title: "Self Love Dharma Talk",
    kind: "Online",
    meta: "Online · 2 hours · US$65",
    image: "/images/ow-selflove-dharma-talk-with-tunjung.jpg",
    alt: "Self love dharma talk with Tunjung",
    summary: "Questions and answers on the spiritual depth of self-love. Ask freely and be yourself with Tunjung.",
    cta: workshopCta("Self Love Dharma Talk"),
  },
  {
    id: "healer-talk",
    title: "Healing Guidance Talk",
    kind: "Online",
    meta: "Online · 2 hours · US$65",
    image: "/images/ow-healingguidance-dharma-talk-with-tunjung.jpg",
    alt: "Healing guidance dharma talk with Tunjung",
    summary: "For healers, future healers and the curious: energy, vibration and growing your healing ability.",
    cta: workshopCta("Healing Guidance Dharma Talk"),
  },
];

// Verbatim excerpts from Google reviews shown on the original site ("…" marks a cut).
export const reviews = [
  {
    name: "Ildiko Ungvari",
    text: "What makes her truly unique is that she sees right through your energetic blocks… Tunjung is the real deal.",
  },
  {
    name: "Trish Sales",
    text: "Right off the bat, she felt my energy and responded with advice that resonated with me so much!",
  },
  {
    name: "Pamela Olvera",
    text: "Tunjung is wise and a wonderful teacher. I truly enjoyed our session, it got deep, honest and real.",
  },
  {
    name: "Birgit Zacher Hanson",
    text: "I could feel a shift in thinking and walked away with an actionable plan. Very powerful session.",
  },
  {
    name: "Jevgēņijs Bačkovs",
    text: "I got deep insights on exactly what I needed and help with some thoughts that were disturbing me.",
  },
  {
    name: "Jamie Zaharoni",
    text: "Tunjung provided a great guidance session today. She gave me such great insight to take with me.",
  },
  {
    name: "Yoko TReE",
    text: "Her story gave me courage and inspiration. Thank you so much.",
  },
  {
    name: "lakshmi layalakshmi",
    text: "Such a great and humbling experience. Very practical approach to healing.",
  },
];

export const gallery = [
  { src: "/images/gallery-3.jpg", caption: "Water purification at a sacred spring" },
  { src: "/images/gallery-4.jpg", caption: "A self-love workshop in the open air" },
  { src: "/images/gallery-5.jpg", caption: "Retreat circle after the ceremony" },
  { src: "/images/gallery-9.jpg", caption: "Making a flower mandala together" },
  { src: "/images/gallery-6.jpg", caption: "Morning practice in the pavilion" },
  { src: "/images/gallery-1.jpg", caption: "One-on-one guidance with Tunjung" },
  { src: "/images/gallery-7.jpg", caption: "Sharing circle in the yoga shala" },
  { src: "/images/gallery-10.jpg", caption: "Sunrise yoga above the rice fields" },
];

export const team = [
  {
    name: "Yu Fuan Doi",
    role: "Intuitive healer leading women's circles and retreats.",
    image: "/images/team-ayu.jpg",
  },
  {
    name: "Nannette Isdito",
    role: "Yin yoga teacher, mala and crystal crafter.",
    image: "/images/team-nannette.jpg",
  },
  {
    name: "Peter Clifford",
    role: "Founder of Anahata Yoga, practising for over fifty years.",
    image: "/images/team-peter.jpg",
  },
];

export const poem = [
  "I'm not a witch, nor a healer, nor a shaman, nor a guru.",
  "I am the soul that is born to this human body",
  "to share with many souls that they are loved.",
  "Call me anything, it's okay,",
  "as long as it's useful for anyone and anything.",
];

export const payment = {
  bank: [
    ["Bank", "BCA (Bank Central Asia)"],
    ["Branch", "Jl. Hasanudin 5, Denpasar, Bali"],
    ["Name", "Ni Putu Ike Rahayu Martini J"],
    ["Account", "0402078667"],
    ["SWIFT", "CENAIDJA"],
  ],
  terms: [
    "A USD 500 deposit confirms your place.",
    "The balance is due 14 days before the retreat begins.",
    "Deposits are not refundable but transfer to any Tunjung retreat or workshop within 12 months.",
    "Cancel more than 15 days before the start for a 50% refund of the full payment.",
    "Later cancellations are non-refundable but transferable within 12 months.",
    "Rooms are queen beds for one person; ask us about twin or triple sharing.",
    "Phones are put away during the retreat day.",
    "Payment fees are paid by the participant. No refunds once the course has begun.",
  ],
};
