import { MenuModulePage } from "../components/MenuModulePage";

export default function OrdersPage() {
  return (
    <MenuModulePage
      title="Orders"
      description="Review your purchases and track shipment status."
      items={[
        "Recent orders",
        "Order tracking",
        "Invoices and receipts",
        "Returns and refunds",
      ]}
    />
  );
}
