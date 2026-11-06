import "../index.css";
import { Hanken_Grotesk } from "next/font/google";
import AppShell from "@/components/AppShell";
import { SITE_URL, SITE_NAME, absoluteUrl } from "@/lib/site";

// Site-wide font. next/font self-hosts it (no request to Google at runtime),
// preloads it and sizes the fallback to match, so text doesn't jump when the
// font arrives. Exposed as --font-hanken and applied to every element in
// index.css, with SF Pro Display / the system font as fallback.
const hanken = Hanken_Grotesk({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-hanken",
});

const TITLE = "Algon Solutions: Smart Healthcare Solutions for Hospitals & Clinics";
const DESCRIPTION =
  "Algon Solutions is a systems and engineering firm in Kochi, India, building hospital management systems, clinic automation, AI and workflow automation, managed engineering teams, and web and SaaS platforms for clients in the USA, India and the UAE.";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: TITLE, template: "%s | Algon Solutions" },
  description: DESCRIPTION,
  authors: [{ name: "Algon Solutions" }],
  applicationName: "Algon Solutions",
  alternates: { canonical: "./" },
  verification: { google: "UhBrU_GnK7qTwhOCvQu_5kjtCKMSEeLejblWoyVRkm4" },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon.png?v=2", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  appleWebApp: { capable: true, statusBarStyle: "black" },
  openGraph: {
    title: "Algon Solutions | The Operational Layer of Your Business",
    description:
      "Hospital management systems, clinic automation, AI and workflow automation, managed engineering teams, and web and SaaS platforms, built around how your organisation actually runs.",
    type: "website",
    siteName: "Algon Solutions",
    images: ["/og-image.webp"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Algon Solutions | Hospital Systems, AI & Engineering Teams",
    description:
      "Hospital operating systems, clinic automation, AI and workflow automation, and dedicated engineering teams. Kochi, India, serving the USA, India and the UAE.",
    images: ["/og-image.webp"],
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#050508",
};

// Structured data for every page: the company (also typed as a local
// business, for its Kochi address and phone) and the website itself.
const ORGANIZATION_JSON_LD = {
  "@type": ["Organization", "ProfessionalService"],
  "@id": absoluteUrl("/#organization"),
  name: SITE_NAME,
  url: SITE_URL,
  logo: absoluteUrl("/logo.png"),
  image: absoluteUrl("/og-image.webp"),
  description: DESCRIPTION,
  email: "support@algonsolutions.com",
  telephone: "+91-9207233587",
  foundingDate: "2023",
  foundingLocation: { "@type": "Place", name: "Kochi, Kerala, India" },
  address: {
    "@type": "PostalAddress",
    streetAddress: "BCG Tower, 11F1, opp. CSEZ, Kakkanad",
    addressLocality: "Kochi",
    addressRegion: "Kerala",
    postalCode: "682037",
    addressCountry: "IN",
  },
  sameAs: [
    "https://www.instagram.com/algonofficial",
    "https://www.linkedin.com/company/algonsolutions/",
  ],
  areaServed: [
    { "@type": "Country", name: "United States" },
    { "@type": "Country", name: "India" },
    { "@type": "Country", name: "United Arab Emirates" },
  ],
  knowsAbout: [
    "Hospital Management Systems",
    "Clinic Automation",
    "Healthcare Software",
    "AI Automation",
    "Workflow Automation",
    "Retrieval-Augmented Generation",
    "Managed Engineering Services",
    "Web Application Development",
    "SaaS Development",
    "Cybersecurity",
  ],
  makesOffer: [
    ["Hospital Management Systems", "Hospital operating systems covering front desk, OPD/IPD, nursing, pharmacy, OT, billing, discharge and follow-up, plus clinic automation for appointments, reminders, follow-ups and IVR patient triage."],
    ["AI & Automation", "Workflow automation, AI agents, clinical documentation, discharge summaries and retrieval-based (RAG) AI on the client's own records."],
    ["Managed Engineering Services", "A dedicated team of architects, developers, QA, cloud and DevOps engineers and a project lead for a defined project and period."],
    ["Web & SaaS Development", "Web applications, SaaS platforms, MVPs, dashboards and internal tools."],
  ].map(([name, description]) => ({
    "@type": "Offer",
    itemOffered: { "@type": "Service", name, description },
  })),
};

const WEBSITE_JSON_LD = {
  "@type": "WebSite",
  "@id": absoluteUrl("/#website"),
  url: SITE_URL,
  name: SITE_NAME,
  inLanguage: "en",
  publisher: { "@id": absoluteUrl("/#organization") },
};

const SITE_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [ORGANIZATION_JSON_LD, WEBSITE_JSON_LD],
};

export default function RootLayout({ children }) {
  return (
    // suppressHydrationWarning: the home page adds a "splash-seen" class to
    // <html> before hydration (see app/page.jsx) — expected, not a mismatch.
    <html lang="en" suppressHydrationWarning className={hanken.variable}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(SITE_JSON_LD) }}
        />
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
