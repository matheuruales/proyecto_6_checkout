import { CartProvider } from "../context/CartContext";
import { MenuModuleHeader } from "./MenuModuleHeader";
import { MobileMenuDrawer } from "./MobileMenuDrawer";

type MenuModulePageProps = {
  title: string;
  description: string;
  items: string[];
};

export function MenuModulePage({ title, description, items }: MenuModulePageProps) {
  return (
    <CartProvider>
      <div className="min-h-screen bg-[#f1f4fb] text-[#1c2549]">
        <MobileMenuDrawer />

        <div className="bg-[#0f1f8d] pb-24">
          <div className="mx-auto w-full max-w-5xl px-4 sm:px-6 pt-8">
            <MenuModuleHeader />
          </div>
        </div>

        <div className="relative mx-auto -mt-16 w-full max-w-5xl px-4 sm:px-6 pb-16">
          <section className="rounded-xl bg-white p-6 sm:p-8 shadow-[0_22px_50px_rgba(16,24,80,0.12)]">
            <h1 className="text-2xl font-semibold text-[#1c2549]">{title}</h1>
            <p className="mt-2 text-sm text-[#7c859f]">{description}</p>

            <ul className="mt-8 space-y-3">
              {items.map((item) => (
                <li
                  key={item}
                  className="rounded-lg border border-[#eef0f6] bg-[#f8f9fd] px-4 py-3 text-sm text-[#1c2549]"
                >
                  {item}
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </CartProvider>
  );
}
