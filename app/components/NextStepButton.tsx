"use client";

import { useCart } from "../context/CartContext";
import { STEPS } from "../data/cartData";

export function NextStepButton() {
  const { nextStep, currentStep } = useCart();
  const isLast = currentStep === STEPS.length - 1;

  return (
    <button
      onClick={nextStep}
      disabled={isLast}
      className="w-full rounded-lg bg-[#0f1f8d] py-4 text-sm font-semibold text-white shadow-[0_16px_30px_rgba(10,20,80,0.25)] hover:bg-[#1b2f94] active:scale-[0.99] transition-all disabled:opacity-60 disabled:cursor-not-allowed"
    >
      {isLast ? "✓ Order Confirmed!" : "Next step"}
    </button>
  );
}
