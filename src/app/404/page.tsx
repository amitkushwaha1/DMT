import type { Metadata } from "next";
import { NotFoundContent } from "@/components/site/NotFoundContent";

export const metadata: Metadata = {
  title: "Page not found",
  description:
    "That page could not be found. Explore Digimark Technologies' services, pricing, AI search insights and contact options.",
  robots: { index: false, follow: true },
  alternates: null,
};

export default function NotFoundPage() {
  return <NotFoundContent />;
}
