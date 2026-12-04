"use client";

import { useMemo, useState } from "react";
import { Icon } from "@/components/Icon";

type SchemaType = "Organization" | "LocalBusiness" | "Service";

const types: SchemaType[] = ["Organization", "LocalBusiness", "Service"];

export function SchemaGenerator() {
  const [type, setType] = useState<SchemaType>("LocalBusiness");
  const [name, setName] = useState("Your business name");
  const [url, setUrl] = useState("https://example.com");
  const [description, setDescription] = useState(
    "An independent search and growth agency helping brands rank on Google and get cited in AI answers."
  );
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");
  const [country, setCountry] = useState("");
  const [linkedin, setLinkedin] = useState("");
  const [copied, setCopied] = useState(false);

  const json = useMemo(() => {
    const data: Record<string, unknown> = {
      "@context": "https://schema.org",
      "@type": type,
      name: name.trim() || "Your business name",
      url: url.trim() || "https://example.com",
    };

    if (description.trim()) data.description = description.trim();
    if (phone.trim()) data.telephone = phone.trim();
    if (linkedin.trim()) data.sameAs = [linkedin.trim()];

    const address: Record<string, string> = {};
    if (city.trim()) address.addressLocality = city.trim();
    if (country.trim()) address.addressCountry = country.trim().toUpperCase();
    if (Object.keys(address).length) {
      data.address = { "@type": "PostalAddress", ...address };
    }

    if (type === "Service") {
      data.provider = {
        "@type": "Organization",
        name: name.trim() || "Your business name",
        url: url.trim() || "https://example.com",
      };
    }

    return JSON.stringify(data, null, 2);
  }, [type, name, url, description, phone, city, country, linkedin]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(json);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const download = () => {
    const blob = new Blob([json], { type: "application/ld+json" });
    const href = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = href;
    a.download = `schema-${type.toLowerCase()}.json`;
    a.click();
    URL.revokeObjectURL(href);
  };

  return (
    <div className="grid border border-line lg:grid-cols-[0.9fr_1.1fr]">
      {/* form */}
      <div className="border-b border-line bg-[#ffffff] p-6 sm:p-8 lg:min-w-0 lg:border-b-0 lg:border-r">
        <div>
          <p className="field-label">Schema type</p>
          <div className="grid grid-cols-3 border border-line">
            {types.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setType(t)}
                aria-pressed={type === t}
                className={`px-2 py-2.5 font-mono text-[0.55rem] tracking-[0.08em] uppercase transition-colors ${
                  type === t
                    ? "bg-navy-900 text-cloud-50"
                    : "text-[#64748b] hover:bg-cloud-100"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label htmlFor="sg-name" className="field-label">
              Business name
            </label>
            <input
              id="sg-name"
              className="field"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your business name"
            />
          </div>

          <div className="sm:col-span-2">
            <label htmlFor="sg-url" className="field-label">
              Website URL
            </label>
            <input
              id="sg-url"
              className="field"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://example.com"
              inputMode="url"
            />
          </div>

          <div className="sm:col-span-2">
            <label htmlFor="sg-desc" className="field-label">
              Short description
            </label>
            <textarea
              id="sg-desc"
              className="field min-h-[86px]"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="One or two sentences describing the business."
            />
          </div>

          <div>
            <label htmlFor="sg-phone" className="field-label">
              Phone
            </label>
            <input
              id="sg-phone"
              className="field"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+91 ..."
            />
          </div>

          <div>
            <label htmlFor="sg-linkedin" className="field-label">
              LinkedIn / profile URL
            </label>
            <input
              id="sg-linkedin"
              className="field"
              value={linkedin}
              onChange={(e) => setLinkedin(e.target.value)}
              placeholder="https://linkedin.com/company/..."
            />
          </div>

          <div>
            <label htmlFor="sg-city" className="field-label">
              City
            </label>
            <input
              id="sg-city"
              className="field"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="City"
            />
          </div>

          <div>
            <label htmlFor="sg-country" className="field-label">
              Country code
            </label>
            <input
              id="sg-country"
              className="field"
              value={country}
              onChange={(e) => setCountry(e.target.value)}
              placeholder="IN"
              maxLength={2}
            />
          </div>
        </div>

        <p className="mt-5 border-t border-line pt-4 text-[0.76rem] leading-relaxed text-muted">
          Paste the generated block inside the{" "}
          <code className="bg-cloud-100 px-1 py-0.5 font-mono text-[0.7rem]">&lt;head&gt;</code> of
          your homepage. Validate with Google&rsquo;s Rich Results Test before shipping.
        </p>
      </div>

      {/* output */}
      <div className="flex min-w-0 flex-col bg-navy-900">
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-3">
          <p className="font-mono text-[0.56rem] tracking-[0.16em] text-gold-400 uppercase">
            application/ld+json
          </p>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={copy}
              className="flex items-center gap-1.5 border border-white/20 px-2.5 py-1.5 font-mono text-[0.52rem] tracking-[0.1em] text-cloud-50 uppercase transition-colors hover:border-gold-400"
            >
              <Icon name={copied ? "check" : "code"} size={12} />
              {copied ? "Copied" : "Copy"}
            </button>
            <button
              type="button"
              onClick={download}
              className="flex items-center gap-1.5 border border-white/20 px-2.5 py-1.5 font-mono text-[0.52rem] tracking-[0.1em] text-cloud-50 uppercase transition-colors hover:border-gold-400"
            >
              <Icon name="arrow-up" size={12} className="rotate-180" />
              JSON
            </button>
          </div>
        </div>

        <pre className="min-w-0 flex-1 overflow-auto p-5 font-mono text-[0.74rem] leading-relaxed text-[#cfd8e6]">
          <code>{json}</code>
        </pre>

        <p className="border-t border-white/10 px-5 py-3 font-mono text-[0.52rem] tracking-[0.1em] text-steel-400 uppercase">
          Generated locally — nothing is sent to a server
        </p>
      </div>
    </div>
  );
}
