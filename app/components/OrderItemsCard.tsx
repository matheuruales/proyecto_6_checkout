"use client";

import { useState } from "react";
import { PencilIcon } from "./icons";
import { CaseThumb, PhoneThumb } from "./ProductThumb";
import { ItemRow } from "./ItemRow";
import { DiscountCodePanel } from "./DiscountCodePanel";
import { useCart } from "../context/CartContext";

export function OrderItemsCard() {
  const { items } = useCart();
  const [showDiscount, setShowDiscount] = useState(false);

  return (
    <div className="overflow-hidden rounded-xl bg-white shadow-[0_22px_50px_rgba(16,24,80,0.12)]">
      <div className="flex items-center justify-between px-6 sm:px-8 pt-8 pb-2">
        <h3 className="text-base font-semibold text-[#1c2549]">Order items</h3>
        <button className="flex items-center gap-2 text-sm font-medium text-[#6c79aa] hover:text-[#1c2549] transition-colors">
          <PencilIcon className="h-4 w-4" />
          <span className="hidden sm:inline">Edit shopping cart</span>
          <span className="sm:hidden">Edit</span>
        </button>
      </div>

      <div className="divide-y divide-[#eef0f6] px-6 sm:px-8">
        {items.length === 0 ? (
          <p className="py-10 text-center text-sm text-[#7c859f]">
            Your cart is empty.
          </p>
        ) : (
          items.map((item) => (
            <ItemRow
              key={item.id}
              id={item.id}
              title={item.title}
              subtitle={item.subtitle}
              quantity={item.quantity}
              priceEach={item.priceEach}
              icon={item.thumb === "case" ? <CaseThumb /> : <PhoneThumb />}
            />
          ))
        )}
      </div>

      <button
        onClick={() => setShowDiscount((v) => !v)}
        className="w-full border-t border-[#eef0f6] bg-[#f4f6fb] px-6 sm:px-8 py-4 text-center text-xs font-medium text-[#6c79aa] hover:bg-[#eef0f8] transition-colors"
      >
        {showDiscount
          ? "▲ Hide discount code"
          : "▼ Have a discount code? Click to enter it."}
      </button>

      {showDiscount && <DiscountCodePanel />}
    </div>
  );
}
