export type CartItem = {
  id: string;
  title: string;
  subtitle: string;
  priceEach: number;
  quantity: number;
  thumb: "case" | "phone";
};

export type DeliveryOption = {
  id: string;
  label: string;
  description: string;
  price: number;
};

export type Step = {
  label: string;
};

export const STEPS: Step[] = [
  { label: "Personal details" },
  { label: "Order details" },
  { label: "Payment" },
  { label: "Confirmation" },
];

export const INITIAL_ITEMS: CartItem[] = [
  {
    id: "1",
    title: "Silicone Case for iPhone 7",
    subtitle: "Product color: Midnight Blue, Turquoise Blue",
    priceEach: 18.2,
    quantity: 2,
    thumb: "case",
  },
  {
    id: "2",
    title: "Tempered Glass for iPhone",
    subtitle: "Size: iPhone 7, iPhone 8",
    priceEach: 5.0,
    quantity: 4,
    thumb: "phone",
  },
  {
    id: "3",
    title: "Tempered Glass for iPhone",
    subtitle: "Size: iPhone 7, iPhone 8",
    priceEach: 5.0,
    quantity: 4,
    thumb: "phone",
  },
];

export const DELIVERY_OPTIONS: DeliveryOption[] = [
  {
    id: "free",
    label: "Standard Delivery",
    description: "5–7 business days",
    price: 0,
  },
  {
    id: "express",
    label: "Express Delivery",
    description: "2–3 business days",
    price: 9.99,
  },
  {
    id: "overnight",
    label: "Overnight Delivery",
    description: "Next business day",
    price: 19.99,
  },
];

export const TAX_RATE = 0.21;
export const INSURANCE_COST = 7.0;

export const DISCOUNT_CODES: Record<string, number> = {
  SAVE10: 10,
  SAVE20: 20,
};
