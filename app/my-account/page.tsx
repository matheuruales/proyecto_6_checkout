import { MenuModulePage } from "../components/MenuModulePage";

export default function MyAccountPage() {
  return (
    <MenuModulePage
      title="My Account"
      description="Manage your personal information and account preferences."
      items={[
        "Profile details",
        "Saved addresses",
        "Payment methods",
        "Communication preferences",
      ]}
    />
  );
}
