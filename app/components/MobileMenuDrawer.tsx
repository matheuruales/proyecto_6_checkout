"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCart } from "../context/CartContext";
import { XIcon } from "./icons";

const menuLinks = [
  { label: "My Account", href: "/my-account" },
  { label: "Orders", href: "/orders" },
  { label: "Wishlist", href: "/wishlist" },
  { label: "Help & Support", href: "/help-support" },
  { label: "Settings", href: "/settings" },
];

export function MobileMenuDrawer() {
  const { menuOpen, setMenuOpen } = useCart();
  const pathname = usePathname();

  return (
    <>
      {menuOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm"
          onClick={() => setMenuOpen(false)}
          aria-hidden="true"
        />
      )}

      <div
        className={`fixed right-0 top-0 z-50 h-full w-72 bg-white shadow-2xl transition-transform duration-300 ease-in-out ${
          menuOpen ? "translate-x-0" : "translate-x-full"
        }`}
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
      >
        <div className="flex items-center justify-between border-b border-[#eef0f6] px-6 py-5">
          <span className="text-lg font-semibold text-[#1c2549]">Menu</span>
          <button
            onClick={() => setMenuOpen(false)}
            className="rounded-full p-1.5 text-[#6c79aa] hover:bg-[#f4f6fb] transition-colors"
            aria-label="Close menu"
          >
            <XIcon className="h-5 w-5" />
          </button>
        </div>

        <nav className="mt-4 px-4">
          <ul className="space-y-1">
            {menuLinks.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className={`block w-full rounded-lg px-4 py-3 text-left text-sm font-medium transition-colors ${
                    pathname === link.href
                      ? "bg-[#eef1fb] text-[#0f1f8d]"
                      : "text-[#1c2549] hover:bg-[#f4f6fb]"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </>
  );
}
