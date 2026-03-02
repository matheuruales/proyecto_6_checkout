"use client";

import { ArrowLeftIcon, MenuIcon } from "./icons";
import { useCart } from "../context/CartContext";

export function CheckoutHeader() {
  const { prevStep, currentStep, setMenuOpen, menuOpen } = useCart();

  return (
    <div className="grid grid-cols-3 items-center text-white">
      <button
        onClick={prevStep}
        disabled={currentStep === 0}
        className="flex items-center gap-2 text-sm font-medium text-white/80 hover:text-white disabled:opacity-40 transition-opacity"
        aria-label="Go back"
      >
        <ArrowLeftIcon className="h-4 w-4 shrink-0" />
        <span className="hidden sm:inline">Go Back</span>
      </button>

      <div className="text-center text-2xl font-semibold tracking-[0.25em]">
        2019
      </div>

      <div className="flex justify-end">
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="rounded-full p-2 text-white/80 hover:text-white hover:bg-white/10 transition-colors"
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          <MenuIcon className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}
