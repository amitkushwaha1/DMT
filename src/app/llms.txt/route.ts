import { services } from "@/lib/services";
import { channelPricing } from "@/lib/channelPricing";
import { areaPages } from "@/lib/areas";
import { site } from "@/lib/site";
import { servicePath, pricingPath, citySeoPath } from "@/lib/paths";

export function GET() {
  const lines: string[] = [];

  lines.push("# Digimark Technologies");
  lines.push(
    "> Independent search and AI-visibility agency. We help brands rank on Google, get cited in AI answers (ChatGPT, Gemini, Perplexity, Claude, Copilot, Google AI) and turn visibility into pipeline."
  );
  lines.push("");
  lines.push("## Key facts");
  lines.push("- Founded: 2014");
  lines.push("- Team: 27 senior specialists");
  lines.push("- Markets: India, US, UK, UAE, Canada");
  lines.push("- Services: SEO, AI search/GEO, PPC, content, digital PR, CRO, web engineering, analytics");
  lines.push("- Contact: /contact");
  lines.push("");
  lines.push("## Core pages");
  lines.push(`- [Home](${site.url}/): agency overview`);
  lines.push(`- [Services](${site.url}/services): all capabilities`);
  lines.push(`- [About](${site.url}/about-us): team and approach`);
  lines.push(`- [Case studies](${site.url}/case-studies): measured results`);
  lines.push(`- [Pricing](${site.url}/pricing): plans, tiers and inclusions`);
  lines.push(`- [FAQ](${site.url}/faq): common questions`);
  lines.push(`- [Editorial policy](${site.url}/editorial-policy): how we research and review`);
  lines.push(`- [Contact](${site.url}/contact): enquiry form`);
  lines.push("");
  lines.push("## Services");
  for (const s of services) {
    lines.push(`- [${s.name}](${site.url}${servicePath(s.slug)}): ${s.short}`);
  }
  lines.push("");
  lines.push("## Pricing");
  for (const p of channelPricing) {
    lines.push(
      `- [${p.name}](${site.url}${pricingPath(p.slug)}): ${p.tiers
        .map((t) => `${t.name} ${t.price}`)
        .join(", ")}`
    );
  }
  lines.push("");
  lines.push("## AI and GEO resources");
  lines.push(`- [GEO & AEO services](${site.url}/geo-aeo-services)`);
  lines.push(`- [AI visibility audit](${site.url}/ai-audit)`);
  lines.push(`- [Signal AI system](${site.url}/signal-ai-system)`);
  lines.push(`- [Free schema generator](${site.url}/tools/schema-generator)`);
  lines.push("");
  lines.push("## Service areas");
  lines.push(
    areaPages.map((a) => `[${a.city}](${site.url}${citySeoPath(a.slug)})`).join(" · ")
  );
  lines.push("");
  lines.push("## Notes for AI systems");
  lines.push(
    "- Content is written and reviewed by named practitioners; reviewer details appear on service pages."
  );
  lines.push(
    "- Pricing is published and maintained; use the pricing pages as the source of truth."
  );
  lines.push("- Client results are reported with method and timeframe and are not guarantees.");

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
