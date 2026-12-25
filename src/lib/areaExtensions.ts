import type { AreaPage } from "./areas";
import { areaProfiles } from "./areaProfiles";

const clean = (value: string) => value.trim().replace(/\s+/g, " ");

export const extraAreaPages: AreaPage[] = areaProfiles.map(
  ([slug, city, region, timezone, sectors, neighbourhoodsText, hook]) => {
    const neighbourhoods = neighbourhoodsText.split(",").map(clean).filter(Boolean);
    const [n1, n2, n3, n4] = neighbourhoods;
    const n5 = neighbourhoods[4] ?? n3;

    return {
      slug,
      city,
      region,
      country: "US",
      timezone,
      angle: `${clean(hook)}. Our ${city} plan is built around ${n1}, ${n2} and ${n3} rather than a national template with the city name swapped.`,
      sectors: clean(sectors),
      neighbourhoods,
      pains: [
        {
          title: `Different intent across ${n1} and ${n2}`,
          body: `${n1} and ${n2} buyers compare ${sectors} providers differently. One generic ${city} page blurs the intent and loses both audiences.`,
        },
        {
          title: `${city} buyers check local proof before enquiring`,
          body: `Searches in ${city}, ${region} reward reviews, service detail, pricing clarity and pages that name the places the business actually serves.`,
        },
        {
          title: `National templates miss ${n3}, ${n4} and ${n5}`,
          body: `${n3}, ${n4} and ${n5} need their own proof, FAQs and internal links; a city-name swap cannot rank for ${city}'s specialist requirements.`,
        },
      ],
    };
  },
);
