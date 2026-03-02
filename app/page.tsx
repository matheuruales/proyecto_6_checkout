import { CartProvider } from "./context/CartContext";
import { CheckoutHeader } from "./components/CheckoutHeader";
import { DeliveryCard } from "./components/DeliveryCard";
import { OrderItemsCard } from "./components/OrderItemsCard";
import { StepBar } from "./components/StepBar";
import { SummaryCard } from "./components/SummaryCard";
import { TrustRow } from "./components/TrustRow";
import { NextStepButton } from "./components/NextStepButton";
import { MobileMenuDrawer } from "./components/MobileMenuDrawer";

export default function Home() {
  return (
    <CartProvider>
      <div className="min-h-screen bg-[#f1f4fb] text-[#1c2549]">
        <MobileMenuDrawer />

        {/* Header band */}
        <div className="bg-[#0f1f8d] pb-28">
          <div className="mx-auto w-full max-w-5xl px-4 sm:px-6 pt-8">
            <CheckoutHeader />
            <StepBar />
          </div>
        </div>

        {/* Main content */}
        <div className="relative mx-auto -mt-20 w-full max-w-5xl px-4 sm:px-6 pb-16">
          <div className="grid gap-6 lg:grid-cols-[1.4fr_0.8fr]">
            <OrderItemsCard />

            <div className="space-y-6">
              <SummaryCard />
              <DeliveryCard />
              <NextStepButton />
            </div>
          </div>

          <div className="mt-16 border-t border-dashed border-[#d9deef] pt-10">
            <TrustRow />
          </div>
        </div>
      </div>
    </CartProvider>
  );
}
