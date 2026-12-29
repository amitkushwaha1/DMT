import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductView } from "@/components/site/ProductView";
import { productBySlug } from "@/lib/products";
import { share } from "@/lib/metadata";

export const metadata: Metadata = {
  title: "AI Marketing Agency & Automation",
  description:
    "AI marketing agency services from Digimark Technologies: instant lead response, lead qualification, routing and follow-up built around your CRM.",
  alternates: { canonical: "/ai-marketing" },
  ...share({
    title: "AI Marketing Agency & Automation",
    description:
      "AI marketing agency services from Digimark Technologies: instant lead response, lead qualification, routing and follow-up built around your CRM.",
    path: "/ai-marketing",
  }),
};

export default function AiMarketingPage() {
  const product = productBySlug["ai-marketing"];
  if (!product) notFound();
  return <ProductView product={product} />;
}
