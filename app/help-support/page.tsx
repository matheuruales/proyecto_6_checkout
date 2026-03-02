import { MenuModulePage } from "../components/MenuModulePage";

export default function HelpSupportPage() {
  return (
    <MenuModulePage
      title="Help & Support"
      description="Get answers and contact support when you need assistance."
      items={[
        "FAQ",
        "Shipping information",
        "Payments and billing",
        "Contact support",
      ]}
    />
  );
}
