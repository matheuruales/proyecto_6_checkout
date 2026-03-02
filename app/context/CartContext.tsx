"use client";

import {
  createContext,
  useContext,
  useState,
  useMemo,
  type ReactNode,
} from "react";
import {
  INITIAL_ITEMS,
  DELIVERY_OPTIONS,
  TAX_RATE,
  INSURANCE_COST,
  DISCOUNT_CODES,
  type CartItem,
} from "../data/cartData";

type Summary = {
  subtotal: number;
  deliveryCost: number;
  tax: number;
  insurance: number;
  discount: number;
  total: number;
};

type CartContextType = {
  items: CartItem[];
  updateQuantity: (id: string, delta: number) => void;
  removeItem: (id: string) => void;
  discountCode: string;
  setDiscountCode: (code: string) => void;
  appliedDiscount: number;
  discountError: boolean;
  applyDiscount: () => void;
  selectedDelivery: string;
  setSelectedDelivery: (id: string) => void;
  currentStep: number;
  nextStep: () => void;
  prevStep: () => void;
  goToStep: (step: number) => void;
  menuOpen: boolean;
  setMenuOpen: (open: boolean) => void;
  summary: Summary;
};

const CartContext = createContext<CartContextType | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(INITIAL_ITEMS);
  const [discountCode, setDiscountCode] = useState("");
  const [appliedDiscount, setAppliedDiscount] = useState(0);
  const [discountError, setDiscountError] = useState(false);
  const [selectedDelivery, setSelectedDelivery] = useState("free");
  const [currentStep, setCurrentStep] = useState(1);
  const [menuOpen, setMenuOpen] = useState(false);

  const updateQuantity = (id: string, delta: number) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, quantity: Math.max(1, item.quantity + delta) }
          : item
      )
    );
  };

  const removeItem = (id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const applyDiscount = () => {
    const amount = DISCOUNT_CODES[discountCode.toUpperCase()];
    if (amount) {
      setAppliedDiscount(amount);
      setDiscountError(false);
    } else {
      setAppliedDiscount(0);
      setDiscountError(true);
    }
  };

  const nextStep = () => setCurrentStep((s) => Math.min(3, s + 1));
  const prevStep = () => setCurrentStep((s) => Math.max(0, s - 1));
  const goToStep = (step: number) => {
    if (step <= currentStep) setCurrentStep(step);
  };

  const deliveryCost =
    DELIVERY_OPTIONS.find((d) => d.id === selectedDelivery)?.price ?? 0;

  const summary = useMemo<Summary>(() => {
    const subtotal = items.reduce(
      (sum, item) => sum + item.priceEach * item.quantity,
      0
    );
    const discount = appliedDiscount;
    const tax = Math.max(0, subtotal - discount) * TAX_RATE;
    const total = subtotal - discount + deliveryCost + tax + INSURANCE_COST;
    return { subtotal, deliveryCost, tax, insurance: INSURANCE_COST, discount, total };
  }, [items, deliveryCost, appliedDiscount]);

  return (
    <CartContext.Provider
      value={{
        items,
        updateQuantity,
        removeItem,
        discountCode,
        setDiscountCode,
        appliedDiscount,
        discountError,
        applyDiscount,
        selectedDelivery,
        setSelectedDelivery,
        currentStep,
        nextStep,
        prevStep,
        goToStep,
        menuOpen,
        setMenuOpen,
        summary,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
