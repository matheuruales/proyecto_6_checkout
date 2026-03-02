import { MenuModulePage } from "../components/MenuModulePage";

export default function WishlistPage() {
  return (
    <MenuModulePage
      title="Wishlist"
      description="Save products to revisit and buy them later."
      items={[
        "Saved products",
        "Price drop alerts",
        "Stock notifications",
        "Move to cart",
      ]}
    />
  );
}
