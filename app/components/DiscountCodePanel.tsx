"use client";

import { useCart } from "../context/CartContext";

export function DiscountCodePanel() {
  const {
    discountCode,
    setDiscountCode,
    applyDiscount,
    appliedDiscount,
    discountError,
  } = useCart();

  return (
    <div className="border-t border-[#eef0f6] bg-[#f9fafd] px-6 sm:px-8 py-5">
      <div className="flex gap-3">
        <input
          type="text"
          value={discountCode}
          onChange={(e) => setDiscountCode(e.target.value.toUpperCase())}
          onKeyDown={(e) => e.key === "Enter" && applyDiscount()}
          placeholder="Enter code (e.g. SAVE10)"
          className="flex-1 rounded-lg border border-[#e3e7f1] px-4 py-2.5 text-sm text-[#1c2549] placeholder:text-[#b0b9d4] focus:border-[#0f1f8d] focus:outline-none focus:ring-1 focus:ring-[#0f1f8d] transition-colors"
        />
        <button
          onClick={applyDiscount}
          className="rounded-lg bg-[#0f1f8d] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1b2f94] active:scale-95 transition-all"
        >
          Apply
        </button>
      </div>

      {appliedDiscount > 0 && (
        <p className="mt-2.5 text-xs font-medium text-emerald-600">
          ✓ Discount of €{appliedDiscount.toFixed(2)} applied successfully!
        </p>
      )}
      {discountError && (
        <p className="mt-2.5 text-xs text-red-500">
          Invalid code. Try SAVE10 or SAVE20.
        </p>
      )}
    </div>
  );
}
