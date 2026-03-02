import { MenuModulePage } from "../components/MenuModulePage";

export default function SettingsPage() {
  return (
    <MenuModulePage
      title="Settings"
      description="Adjust security, notifications, and application behavior."
      items={[
        "Security",
        "Notification preferences",
        "Language and region",
        "Privacy controls",
      ]}
    />
  );
}
