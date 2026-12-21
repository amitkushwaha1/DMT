import { Eyebrow } from "@/components/site/Eyebrow";
import { Sparkles } from "@/components/site/Sparkles";
import Image from "next/image";

type Cert = { name: string; logo: string; line: string; type?: "badge" | "logo"; blend?: boolean };

const certs: Cert[] = [
  {
    name: "Google Partner",
    logo: "/images/badges/Google.png",
    line: "Google Ads & Analytics partner",
  },
  {
    name: "Meta Partner",
    logo: "/images/badges/Meta.png",
    line: "Meta Business Partner for paid social",
  },
  {
    name: "Clutch",
    logo: "/images/badges/Clutch.png",
    line: "Top-rated agency on Clutch",
  },
  {
    name: "GoodFirms",
    logo: "/images/badges/GoodFirms.png",
    line: "Verified agency on GoodFirms",
  },
  {
    name: "DesignRush",
    logo: "/images/badges/DesignRush.png",
    line: "Featured digital agency on DesignRush",
  },
  {
    name: "SEMrush Certifications",
    logo: "/images/badges/SEMrush.png",
    line: "SEMrush-certified SEO team",
  },
  {
    name: "Facebook Blueprint Certified",
    logo: "/images/badges/Facebook.png",
    line: "Blueprint-certified media buyers",
  },
  {
    name: "Google Analytics 4",
    logo: "/logos/ga4.svg",
    line: "Analytics & measurement in GA4",
    type: "logo",
  },
  {
    name: "Shopify",
    logo: "/logos/shopify.svg",
    line: "Ecommerce growth on Shopify",
    type: "logo",
  },
  {
    name: "Trustpilot",
    logo: "/images/badges/Trustpilot.webp",
    line: "Verified reviews on Trustpilot",
    blend: true,
  },
  {
    name: "Amazon Ads",
    logo: "/images/badges/AmazonAds.webp",
    line: "Amazon Ads & marketplace growth",
    blend: true,
  },
  {
    name: "LinkedIn Ads",
    logo: "/logos/linkedin.svg",
    line: "B2B demand on LinkedIn",
    type: "logo",
  },
];

export function Recognition() {
  return (
    <section className="relative overflow-hidden bg-white py-16 md:py-24">
      <Sparkles variant="section" />
      <div className="shell">
        <div className="reveal mx-auto max-w-2xl text-center">
          <Eyebrow>Recognition</Eyebrow>
          <h2 className="h2 mt-4 text-ink">Platforms, tools &amp; certifications</h2>
          <p className="lead mx-auto mt-3 max-w-xl">
            The partner, review and certification badges behind the work.
          </p>
        </div>

        <div className="mt-9 flex flex-wrap justify-center gap-3">
          {certs.map((c, i) => (
            <div
              key={c.name}
              className="reveal group relative flex w-[calc(50%-0.375rem)] flex-col items-center gap-4 rounded-2xl border border-line bg-cloud-50 px-3 py-6 text-center transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:bg-white hover:shadow-[0_22px_40px_-24px_rgba(10, 37, 64,0.45)] sm:w-[calc(33.333%-0.5rem)] lg:w-[calc(25%-0.5625rem)]"
              data-delay={i * 20}
            >
              <span className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-200/70 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
              {c.type === "logo" ? (
                <span className="flex h-24 w-24 items-center justify-center rounded-full border border-line bg-white shadow-[inset_0_1px_0_rgba(255, 255, 255,0.9),0_12px_26px_-18px_rgba(10, 37, 64,0.5)] transition-transform duration-300 group-hover:scale-105 sm:h-28 sm:w-28">
                  <Image
                    src={c.logo}
                    alt={`${c.name} logo`}
                    width={64}
                    height={64}
                    unoptimized
                    className="h-10 w-10 object-contain sm:h-12 sm:w-12"
                  />
                </span>
              ) : (
                <Image
                  src={c.logo}
                  alt={`${c.name} badge`}
                  width={200}
                  height={200}
                  className={`h-24 w-24 object-contain transition-transform duration-300 group-hover:scale-105 sm:h-28 sm:w-28${
                    c.blend ? " mix-blend-multiply" : ""
                  }`}
                />
              )}
              <p className="text-[0.7rem] font-medium leading-snug text-muted">{c.line}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
