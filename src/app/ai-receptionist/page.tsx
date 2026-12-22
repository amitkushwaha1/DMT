import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductView } from "@/components/site/ProductView";
import { productBySlug } from "@/lib/products";
import { share } from "@/lib/metadata";

export const metadata: Metadata = {
  title: "AI receptionist & missed-call recovery",
  description:
    "An AI receptionist that answers around the clock, texts missed callers back in seconds and books appointments into your calendar.",
  alternates: { canonical: "/ai-receptionist" },
  ...share({
    title: "AI receptionist & missed-call recovery",
    description: "An AI receptionist that answers around the clock, texts missed callers back in seconds and books appointments into your calendar.",
    path: "/ai-receptionist",
  }),
};

export default function AiReceptionistPage() {
  const product = productBySlug["ai-receptionist"];
  if (!product) notFound();
  return <ProductView product={product} />;
}
