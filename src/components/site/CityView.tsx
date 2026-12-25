import { SubPage } from "@/components/site/SubPage";
import type { AreaPage } from "@/lib/areas";

export function CityView({
  area,
  base = "areas",
}: {
  area: AreaPage;
  base?: "areas" | "locations";
}) {
  const allLabel = base === "areas" ? "All service areas" : "All locations";
  const allHref = base === "areas" ? "/areas" : "/locations";

  return (
    <SubPage
      eyebrow={`${area.city} · ${area.country}`}
      title={<>Search visibility in {area.city}, built on local evidence.</>}
      lead={area.angle}
      crumbs={[{ label: base === "areas" ? "Service areas" : "Locations", href: allHref }, { label: area.city }]}
      meta={`${area.timezone} coverage · Local + remote delivery`}
      primary={{ label: "Request a local plan", href: "/contact" }}
      facts={[
        { value: area.timezone, label: "Working timezone" },
        { value: area.region, label: "State / province" },
        { value: `${area.neighbourhoods.length}`, label: "Local clusters mapped" },
        { value: area.city, label: "Market focus" },
      ]}
      image={{
        src: "/images/city-banner.svg",
        alt: `Abstract skyline representing the ${area.city} market`,
        caption: "Local search programmes are built per market, not from one national template.",
      }}
      intro={[
        `Local search in ${area.city} is not a single market. We support ${area.sectors} businesses across ${area.region}, and buyers research with different intent, competitors and proof requirements depending on the neighbourhood and the category. We build separate demand maps rather than one generic page with the city name inserted.`,
        `The programme usually combines technical SEO, location architecture, content and paid media where organic is slow to build. Reporting is segmented by ${area.city} so you can see which parts of the metro actually produce pipeline.`,
      ]}
      features={[
        { title: "Local search audit", body: `Ranking grid, profile health and competitor gaps across ${area.city}.` },
        { title: "Location architecture", body: "A scalable template with real local proof, service detail and structured data." },
        { title: "Market content", body: `Pages written for ${area.city} buyers, not a national template with the city swapped.` },
        { title: "Paid support", body: "High-intent search capture in the areas where organic takes longer to build." },
        { title: "Review programme", body: "A compliant request flow that improves local visibility and conversion." },
        { title: "Local reporting", body: "Calls, direction requests, forms and booked appointments by location." },
      ]}
      featuresHeading={{
        eyebrow: "Scope",
        title: `What a ${area.city} programme includes.`,
        lead: "Scoped to the number of locations, languages and markets you actually operate in.",
      }}
      steps={[
        { title: "Map the demand", body: `Search volume, competitors and intent across ${area.city} and surrounding areas.` },
        { title: "Fix the foundation", body: "Profiles, citations, site architecture and template performance." },
        { title: "Build local proof", body: "Location content, reviews and community references models can verify." },
        { title: "Measure locally", body: "Reporting by location, with calls and bookings attributed to source." },
      ]}
      stepsHeading={{ eyebrow: "Process", title: "From visibility to booked appointments." }}
      faqs={[
        {
          q: `Do you work with businesses outside ${area.city}?`,
          a: `Yes. We cover North American markets directly and deliver remotely in others. Communication happens over email and shared documents in ${area.timezone} working hours.`,
        },
        {
          q: "Can you manage multiple locations in one metro?",
          a: "Yes. We build per-location pages and profiles with shared governance, so each location has unique proof without duplicating content.",
        },
        {
          q: "How long until local results appear?",
          a: "Map-pack movement often shows in 6–12 weeks once profiles and reviews are fixed. Competitive organic terms take longer.",
        },
      ]}
      related={[
        { label: "Local SEO services", href: "/local-seo-services" },
        { label: allLabel, href: allHref },
        { label: "Pricing", href: "/pricing" },
      ]}
      cta={{
        title: `Want a ${area.city}-specific plan?`,
        body: `We will review your current visibility in ${area.city}, size the opportunity and send a scoped plan with timelines and cost.`,
        primary: { label: "Request a local audit", href: "/contact" },
      }}
    />
  );
}
