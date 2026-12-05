import type { Metadata } from "next";
import ServicesClient from "./ServicesClient";
import { ServicesSchema } from "@/components/JsonLd";
import { buildMeta } from "@/lib/seo";

export const metadata: Metadata = buildMeta({
  title: "Web Design, Branding, Marketing & AI Automation Services",
  description:
    "Website design, brand identity, marketing, SEO, content, and AI automation services from a Charlotte agency working nationwide. See how each project works.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <ServicesClient />
      <ServicesSchema />
    </>
  );
}
