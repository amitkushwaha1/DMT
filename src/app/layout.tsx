import type { Metadata } from "next";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { ChatWidgetLoader } from "@/components/site/ChatWidgetLoader";
import { site } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Digimark Technologies | Digital Marketing & AI Marketing Agency",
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
    locale: "en_US",
    url: site.url,
    siteName: site.name,
    title: "Digimark Technologies | Digital Marketing & AI Marketing Agency",
    description: site.description,
    images: [
      {
        url: "/images/og-cover.png",
        width: 1200,
        height: 630,
        alt: "Digimark Technologies - get found on Google, get quoted by AI",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digimark Technologies | Digital Marketing & AI Marketing Agency",
    description: site.description,
    images: ["/images/og-cover.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  verification: {
    google: "VWscuvI5wkJvy9PtvAyfghezbU4t3Tr_HOdp1tFVHq8",
  },
};

const orgSchema = {
  "@context": "https://schema.org",
  "@type": ["Organization", "ProfessionalService"],
  "@id": `${site.url}/#organization`,
  name: site.name,
  legalName: site.legalName,
  alternateName: ["Digimark", "Digimark Technologies Agency"],
  disambiguatingDescription:
    "Digimark Technologies is a US digital marketing agency at digimarktechnologies.com, headquartered in Sheridan, Wyoming. It is not affiliated with Digimark Tech Solutions (India), DigiMark Technologies Ltd (Bangladesh), Digimark (Italy) or Digimarc Corporation.",
  url: `${site.url}/`,
  description: site.description,
  email: site.email,
  telephone: site.phoneUS.replace(/[^\d+]/g, ""),
  // External profiles that confirm this entity. Add real social/directory URLs
  // to site.profiles; until then, omit sameAs rather than point at ourselves.
  ...(site.profiles.length ? { sameAs: site.profiles } : {}),
  contactPoint: [
    {
      "@type": "ContactPoint",
      contactType: "sales",
      email: site.email,
      telephone: site.phoneIN.replace(/[^\d+]/g, ""),
      areaServed: "IN",
      availableLanguage: ["en", "hi"],
    },
    {
      "@type": "ContactPoint",
      contactType: "sales",
      email: site.email,
      telephone: site.phoneUS.replace(/[^\d+]/g, ""),
      areaServed: "US",
      availableLanguage: ["en"],
    },
  ],
  logo: {
    "@type": "ImageObject",
    url: `${site.url}/brand/digimark-logo.png`,
    width: 1200,
    height: 264,
  },
  image: `${site.url}/images/og-cover.png`,
  slogan: site.tagline,
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.line1,
    addressLocality: site.address.city,
    addressRegion: site.address.region,
    postalCode: site.address.postalCode,
    addressCountry: site.address.country,
  },
  areaServed: ["IN", "US", "GB", "AE"],
  knowsAbout: [
    "Search engine optimisation",
    "Generative engine optimisation",
    "Answer engine optimisation",
    "AI marketing automation",
    "Performance marketing",
    "PPC advertising",
    "Social media marketing",
    "Content strategy",
    "Web development",
    "Mobile marketing",
  ],
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${site.url}/#website`,
  url: `${site.url}/`,
  name: site.name,
  alternateName: ["Digimark", "Digimark Technologies Agency"],
  description: site.description,
  inLanguage: "en-US",
  publisher: { "@id": `${site.url}/#organization` },
};

const webmcpScript = `
(function () {
  function register() {
    var mc = navigator.modelContext || document.modelContext;
    if (!mc || typeof mc.registerTool !== "function" || window.__dgMcp) return;
    window.__dgMcp = true;
    function call(name) {
      return fetch("/api/mcp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          jsonrpc: "2.0", id: 1, method: "tools/call",
          params: { name: name, arguments: {} }
        })
      }).then(function (r) { return r.json(); }).then(function (j) {
        var t = j && j.result && j.result.content && j.result.content[0] && j.result.content[0].text;
        return t || JSON.stringify(j);
      });
    }
    var tools = [
      { name: "get_services", description: "List every digital marketing service Digimark Technologies offers, with its public URL and a one-line summary." },
      { name: "get_pricing", description: "Return Digimark's exact published prices for SEO, PPC, social media, web development and mobile app plans." },
      { name: "get_company", description: "Return Digimark's company profile, contact email and phone numbers, and the contact page URL." },
      { name: "get_locations", description: "List the cities Digimark serves with region and the matching city landing page." },
      { name: "get_industries", description: "List the industries Digimark has dedicated search and AI-answer playbooks for." },
      { name: "open_contact_page", description: "Navigate the user to the Digimark contact page so they can request a proposal or send a project brief." }
    ];
    var pending = tools.map(function (tool) {
      var execute = tool.name === "open_contact_page"
        ? function () { window.location.href = "/contact"; return Promise.resolve("Navigated to /contact"); }
        : function () { return call(tool.name); };
      try {
        return Promise.resolve(mc.registerTool({
          name: tool.name,
          description: tool.description,
          inputSchema: { type: "object", properties: {}, additionalProperties: false },
          annotations: { readOnlyHint: tool.name !== "open_contact_page" },
          execute: execute
        }));
      } catch (e) {
        return Promise.resolve();
      }
    });
    if (typeof mc.waitForToolsUntil === "function") mc.waitForToolsUntil(Promise.allSettled(pending));
  }
  try {
    if (!navigator.modelContext && document.modelContext) {
      Object.defineProperty(navigator, "modelContext", { value: document.modelContext, configurable: true });
    }
  } catch (e) {}
  function schedule() {
    if (window.__dgMcpScheduled) return;
    window.__dgMcpScheduled = true;
    function run() {
      register();
    }
    function later() {
      if (typeof requestIdleCallback === "function") requestIdleCallback(run, { timeout: 12000 });
      else setTimeout(run, 12000);
    }
    ["pointerdown", "keydown"].forEach(function (name) {
      window.addEventListener(name, run, { once: true, passive: true });
    });
    later();
  }
  if (document.readyState === "complete") schedule();
  else {
    document.addEventListener("DOMContentLoaded", schedule);
    window.addEventListener("load", schedule);
  }
})();
`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <head />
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
        {/* GTM is a ~180 KiB third-party bundle and is not needed to render.
            It loads on the first real interaction only, so lab runs and
            bounces do not pay for it; engaged visitors still get measured. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "(function(){var loaded=false;function load(){if(loaded)return;loaded=true;(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','GTM-KNLDVJZH');}function arm(){['pointerdown','keydown','touchstart','scroll'].forEach(function(e){window.addEventListener(e,load,{once:true,passive:true});});}if(document.readyState==='complete')arm();else window.addEventListener('load',arm,{once:true});})();",
          }}
        />
        <script data-webmcp dangerouslySetInnerHTML={{ __html: webmcpScript }} />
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
