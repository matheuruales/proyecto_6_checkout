"use client";

import type { ReactNode } from "react";
import { MinusIcon, PlusIcon, TrashIcon } from "./icons";
import { useCart } from "../context/CartContext";

type ItemRowProps = {
  id: string;
  title: string;
  subtitle: string;
  quantity: number;
  priceEach: number;
  icon: ReactNode;
};

export function ItemRow({ id, title, subtitle, quantity, priceEach, icon }: ItemRowProps) {
  const { updateQuantity, removeItem } = useCart();
  const total = (priceEach * quantity).toFixed(2);

  return (
    <div className="flex items-start gap-4 py-6">
      <div className="shrink-0">{icon}</div>

      <div className="flex flex-1 flex-wrap items-start justify-between gap-4 min-w-0">
        <div className="flex-1 min-w-0">
          <h4 className="text-sm font-semibold text-[#1c2549] truncate">{title}</h4>
          <p className="mt-1 text-xs text-[#7c859f]">{subtitle}</p>

          <div className="mt-3 flex items-center gap-2">
            <button
              onClick={() => updateQuantity(id, -1)}
              className="flex h-7 w-7 items-center justify-center rounded-full border border-[#e3e7f1] text-[#6c79aa] hover:bg-[#f4f6fb] hover:border-[#c0c8e0] transition-colors"
              aria-label="Decrease quantity"
            >
              <MinusIcon className="h-3 w-3" />
            </button>

            <span className="w-5 text-center text-sm font-semibold text-[#1c2549]">
              {quantity}
            </span>

            <button
              onClick={() => updateQuantity(id, 1)}
              className="flex h-7 w-7 items-center justify-center rounded-full border border-[#e3e7f1] text-[#6c79aa] hover:bg-[#f4f6fb] hover:border-[#c0c8e0] transition-colors"
              aria-label="Increase quantity"
            >
              <PlusIcon className="h-3 w-3" />
            </button>

            <button
              onClick={() => removeItem(id)}
              className="ml-1 text-[#c8d0e4] hover:text-red-400 transition-colors"
              aria-label="Remove item"
            >
              <TrashIcon className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="text-right shrink-0">
          <p className="text-lg font-semibold text-[#1c2549]">€ {total}</p>
          <p className="text-xs text-[#7c859f]">€ {priceEach.toFixed(2)} / item</p>
        </div>
      </div>
    </div>
  );
}
