import { HeadsetIcon, LockIcon, ShieldIcon } from "./icons";

const items = [
  {
    title: "Your information is Safe",
    description:
      "The total cost consist of the tax, insurance and the delivery charge.",
    Icon: LockIcon,
  },
  {
    title: "Secure checkout",
    description:
      "The total cost consist of the tax, insurance and the delivery charge.",
    Icon: ShieldIcon,
  },
  {
    title: "24/7 Support",
    description:
      "The total cost consist of the tax, insurance and the delivery charge.",
    Icon: HeadsetIcon,
  },
];

export function TrustRow() {
  return (
    <div className="grid gap-10 text-center md:grid-cols-3">
      {items.map(({ title, description, Icon }) => (
        <div key={title} className="space-y-3">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-white shadow-sm">
            <Icon className="h-6 w-6 text-[#f0a24b]" />
          </div>
          <h4 className="text-sm font-semibold text-[#1c2549]">{title}</h4>
          <p className="text-xs leading-5 text-[#7c859f]">{description}</p>
        </div>
      ))}
    </div>
  );
}
