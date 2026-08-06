import CheckoutWizard from "@/components/checkout/CheckoutWizard";
import { topPathologistsConfig } from "@/lib/config";

export const metadata = {
  title: "Get Listed — TopPathologists.com",
  description: "List your pathology practice on TopPathologists.com.",
};

export default function CheckoutPage() {
  return <CheckoutWizard config={topPathologistsConfig} />;
}
