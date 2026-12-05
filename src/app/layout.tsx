import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { ScrollReveal } from "@/components/site/ScrollReveal";
import { ChatWidgetLoader } from "@/components/site/ChatWidgetLoader";
import { WebMCP } from "@/components/site/WebMCP";
import { PREVIEW_MODE } from "@/lib/preview";
import { site } from "@/lib/site";
import "./globals.css";

const bodyFont = DM_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-body",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — SEO, AI search & performance marketing`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  keywords: [
    "digital marketing agency USA",
    "SEO agency USA",
    "PPC agency USA",
    "web design agency USA",
    "SEO agency",
    "AI SEO",
    "GEO services",
    "AEO",
    "LLM optimisation",
    "PPC agency",
    "content marketing",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: site.url,
    siteName: site.name,
    title: `${site.name} — search-first growth for the AI era`,
    description: site.description,
    images: [{ url: "/images/og-cover.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — search-first growth for the AI era`,
    description: site.description,
    images: ["/images/og-cover.png"],
  },
  robots: { index: !PREVIEW_MODE, follow: !PREVIEW_MODE },
  verification: {
    google: "VWscuvI5wkJvy9PtvAyfghezbU4t3Tr_HOdp1tFVHq8",
  },
  alternates: { canonical: "/" },
};

const orgSchema = {
  "@context": "https://schema.org",
  "@type": ["Organization", "ProfessionalService"],
  "@id": `${site.url}/#organization`,
  name: site.name,
  legalName: site.legalName,
  url: site.url,
  description: site.description,
  email: site.email,
  telephone: site.phoneUS.replace(/[^\d+]/g, ""),
  // External profiles that confirm this entity. Add social/directory URLs here.
  sameAs: [site.url, ...site.profiles],
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "sales",
    email: site.email,
    telephone: site.phoneIN.replace(/[^\d+]/g, ""),
    availableLanguage: ["en"],
  },
  logo: {
    "@type": "ImageObject",
    url: `${site.url}/icon.svg`,
  },
  image: `${site.url}/opengraph-image`,
  address: {
    "@type": "PostalAddress",
    addressCountry: "US",
    addressRegion: "United States",
  },
  areaServed: ["IN", "US", "GB", "AE"],
  knowsAbout: [
    "Search engine optimisation",
    "Generative engine optimisation",
    "Answer engine optimisation",
    "Performance marketing",
    "Content strategy",
    "Web development",
  ],
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${site.url}/#website`,
  url: site.url,
  name: site.name,
  publisher: { "@id": `${site.url}/#organization` },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={bodyFont.variable} data-scroll-behavior="smooth">
      <head>
        <script async src="https://www.googletagmanager.com/gtm.js?id=GTM-KNLDVJZH" />
        <script
          dangerouslySetInnerHTML={{
            __html:
              "window.dataLayer = window.dataLayer || [];function gtag(){dataLayer.push(arguments);}gtag('js', new Date());",
          }}
        />
      </head>
      <body id="top">
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-KNLDVJZH"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded focus:bg-navy-900 focus:px-4 focus:py-2 focus:text-sm focus:text-white"
        >
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <ChatWidgetLoader />
        <ScrollReveal />
        <WebMCP />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
      </body>
    </html>
  );
}
