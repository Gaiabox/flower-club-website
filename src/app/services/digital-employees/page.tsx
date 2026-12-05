import type { Metadata } from "next";
import DigitalEmployeesClient from "./DigitalEmployeesClient";
import { buildMeta } from "@/lib/seo";

export const metadata: Metadata = buildMeta({
  title: "AI Automation for Business: AI Agents, Workflows & Training",
  description:
    "AI automation for small businesses: AI agents, workflow automation, lead follow-up, and CRM connections, plus AI across marketing, video, SEO, and code.",
  path: "/services/digital-employees",
});

export default function DigitalEmployeesPage() {
  return <DigitalEmployeesClient />;
}
