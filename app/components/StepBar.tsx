"use client";

import { ArrowLeftIcon, CheckIcon } from "./icons";
import { useCart } from "../context/CartContext";
import { STEPS } from "../data/cartData";

export function StepBar() {
  const { currentStep, prevStep, goToStep } = useCart();

  return (
    <div className="mt-6 rounded-lg bg-[#1b2f94] px-4 sm:px-6 py-4 text-white shadow-[0_12px_30px_rgba(9,20,80,0.25)]">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3 sm:gap-5">
          {STEPS.map((step, index) => {
            const state =
              index < currentStep
                ? "done"
                : index === currentStep
                ? "active"
                : "upcoming";

            const circleStyles =
              state === "done"
                ? "bg-[#f3a94a] text-white"
                : state === "active"
                ? "bg-white text-[#1b2f94]"
                : "bg-[#13246b] text-white/50";

            const isClickable = index <= currentStep;

            return (
              <button
                key={step.label}
                onClick={() => goToStep(index)}
                disabled={!isClickable}
                className="flex items-center gap-2 sm:gap-3 disabled:cursor-not-allowed group"
                aria-current={state === "active" ? "step" : undefined}
              >
                <div
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-semibold transition-all ${circleStyles} ${
                    isClickable ? "group-hover:opacity-80" : ""
                  }`}
                >
                  {state === "done" ? (
                    <CheckIcon className="h-4 w-4" />
                  ) : (
                    index + 1
                  )}
                </div>
                <span
                  className={`hidden sm:inline text-sm font-medium transition-opacity ${
                    state === "upcoming" ? "text-white/40" : "text-white/90"
                  }`}
                >
                  {step.label}
                </span>
              </button>
            );
          })}
        </div>

        <button
          onClick={prevStep}
          disabled={currentStep === 0}
          className="flex items-center gap-2 text-sm font-medium text-white/70 hover:text-white disabled:opacity-30 transition-opacity"
        >
          <ArrowLeftIcon className="h-4 w-4" />
          <span className="hidden sm:inline">Previous step</span>
        </button>
      </div>
    </div>
  );
}
