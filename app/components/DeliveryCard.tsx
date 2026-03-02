"use client";

import { useState } from "react";
import { PlusIcon, MinusIcon } from "./icons";
import { useCart } from "../context/CartContext";
import { DELIVERY_OPTIONS } from "../data/cartData";

export function DeliveryCard() {
  const [open, setOpen] = useState(false);
  const { selectedDelivery, setSelectedDelivery } = useCart();
  const current = DELIVERY_OPTIONS.find((d) => d.id === selectedDelivery);

  return (
    <div className="rounded-xl bg-white p-5 shadow-[0_18px_40px_rgba(16,24,80,0.1)]">
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between"
        aria-expanded={open}
      >
        <div className="text-left">
          <h4 className="text-sm font-semibold text-[#1c2549]">Delivery</h4>
          {!open && current && (
            <p className="mt-0.5 text-xs text-[#7c859f]">
              {current.label} —{" "}
              {current.price === 0 ? "FREE" : `€ ${current.price.toFixed(2)}`}
            </p>
          )}
        </div>
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#e3e7f1] text-[#6c79aa]">
          {open ? (
            <MinusIcon className="h-4 w-4" />
          ) : (
            <PlusIcon className="h-4 w-4" />
          )}
        </span>
      </button>

      {open && (
        <div className="mt-4 space-y-3">
          {DELIVERY_OPTIONS.map((option) => (
            <label
              key={option.id}
              className={`flex cursor-pointer items-center justify-between rounded-lg border p-4 transition-colors ${
                selectedDelivery === option.id
                  ? "border-[#0f1f8d] bg-[#f0f2fc]"
                  : "border-[#e3e7f1] hover:border-[#9ba5c9]"
              }`}
            >
              <div className="flex items-center gap-3">
                <input
                  type="radio"
                  name="delivery"
                  value={option.id}
                  checked={selectedDelivery === option.id}
                  onChange={() => setSelectedDelivery(option.id)}
                  className="accent-[#0f1f8d]"
                />
                <div>
                  <p className="text-sm font-medium text-[#1c2549]">
                    {option.label}
                  </p>
                  <p className="text-xs text-[#7c859f]">{option.description}</p>
                </div>
              </div>
              <span className="text-sm font-semibold text-[#1c2549] shrink-0">
                {option.price === 0 ? "FREE" : `€ ${option.price.toFixed(2)}`}
              </span>
            </label>
          ))}
        </div>
      )}
    </div>
  );
}
