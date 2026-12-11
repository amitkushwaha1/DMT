import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductView } from "@/components/site/ProductView";
import { productBySlug } from "@/lib/products";
import { share } from "@/lib/metadata";

export const metadata: Metadata = {
  title: "AI marketing automation",
  description:
    "Instant lead response, qualification, routing and follow-up built around your CRM. Marketing that replies in minutes, not days.",
  alternates: { canonical: "/ai-marketing" },
  ...share({
    title: "AI marketing automation",
    description: "Instant lead response, qualification, routing and follow-up built around your CRM. Marketing that replies in minutes, not days.",
    path: "/ai-marketing",
  }),
};

export default function AiMarketingPage() {
  const product = productBySlug["ai-marketing"];
  if (!product) notFound();
  return <ProductView product={product} />;
}
