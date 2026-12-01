import type { Metadata } from "next";
import DigitalEmployeesClient from "./DigitalEmployeesClient";
import { buildMeta } from "@/lib/seo";

export const metadata: Metadata = buildMeta({
  title: "AI Marketing, Creative, Code & Business Automation",
  description:
    "AI across strategy, social media, video, SEO, AI search, websites, code, and business automation, with training for your team.",
  path: "/services/digital-employees",
});

export default function DigitalEmployeesPage() {
  return <DigitalEmployeesClient />;
}
