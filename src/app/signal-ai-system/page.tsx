import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductView } from "@/components/site/ProductView";
import { productBySlug } from "@/lib/products";

export const metadata: Metadata = {
  title: "Signal — our search operating system",
  description:
    "One workspace for rankings, AI citations, content delivery and pipeline. The operating system behind every Digimark programme.",
  alternates: { canonical: "/signal-ai-system" },
};

export default function SignalPage() {
  const product = productBySlug["signal-ai-system"];
  if (!product) notFound();
  return <ProductView product={product} />;
}
