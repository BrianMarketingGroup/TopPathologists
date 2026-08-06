import type { Metadata } from "next";
import CheckoutWizard from "@/components/checkout/CheckoutWizard";
import { topPathologistsConfig } from "@/lib/config";
import { siteConfig } from "@/site.config";

export const metadata: Metadata = {
  title: `List Your Practice — ${siteConfig.name}`,
  description: "Apply to list your pathology practice on TopPathologists.com and reach patients and referring physicians searching for pathology expertise in your city.",
};

export default function ApplyPage() {
  return <CheckoutWizard config={topPathologistsConfig} />;
}
