"use client";

import { useCart } from "../context/CartContext";

export function SummaryCard() {
  const { summary } = useCart();
  const { subtotal, deliveryCost, tax, insurance, discount, total } = summary;

  const rows = [
    { label: "Subtotal", value: `€ ${subtotal.toFixed(2)}` },
    {
      label: "Delivery",
      value: deliveryCost === 0 ? "FREE" : `€ ${deliveryCost.toFixed(2)}`,
    },
    { label: "Tax (21%)", value: `€ ${tax.toFixed(2)}` },
    { label: "Insurance", value: `€ ${insurance.toFixed(2)}` },
    ...(discount > 0
      ? [{ label: "Discount", value: `-€ ${discount.toFixed(2)}`, highlight: true }]
      : []),
  ] as { label: string; value: string; highlight?: boolean }[];

  return (
    <div className="rounded-xl bg-white p-6 shadow-[0_22px_50px_rgba(16,24,80,0.12)]">
      <h3 className="text-base font-semibold text-[#1c2549]">Summary</h3>
      <p className="mt-2 text-xs leading-5 text-[#7c859f]">
        The total cost includes tax, insurance and delivery charges.
      </p>

      <div className="mt-4 space-y-3 text-sm text-[#6c79aa]">
        {rows.map((row) => (
          <div key={row.label} className="flex items-center justify-between">
            <span>{row.label}</span>
            <span
              className={`font-semibold ${
                row.highlight ? "text-emerald-600" : "text-[#1c2549]"
              }`}
            >
              {row.value}
            </span>
          </div>
        ))}
      </div>

      <div className="mt-5 border-t border-[#eef0f6] pt-4">
        <div className="flex items-center justify-between font-semibold text-[#1c2549]">
          <span className="text-sm">TOTAL:</span>
          <span className="text-base">€ {total.toFixed(2)}</span>
        </div>
      </div>
    </div>
  );
}
