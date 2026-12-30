import { CreditCard, LogOut, Settings, User } from "lucide-react";
import {
  DarkDropdownMenu,
  type DarkDropdownMenuItem,
} from "@/components/DarkDropdownMenu";

const menuItems: DarkDropdownMenuItem[] = [
  { label: "Profile", icon: User },
  { label: "Settings", icon: Settings, shortcut: "⌘," },
  { label: "Billing", icon: CreditCard },
  { label: "Sign out", icon: LogOut, danger: true, separatorBefore: true },
];

export default function DropdownDemoPage() {
  return (
    <div className="min-h-screen w-full bg-[#090909] flex items-center justify-center p-6">
      <div className="rounded-2xl p-px bg-[repeating-linear-gradient(135deg,rgba(255,255,255,0.22)_0px,rgba(255,255,255,0.22)_1px,transparent_1px,transparent_6px)]">
        <div className="relative flex items-center justify-center overflow-hidden rounded-[15px] bg-[#101010] px-14 py-16 sm:px-24 sm:py-20">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(255,255,255,0.05),transparent_65%)]"
          />
          <div className="relative">
            <DarkDropdownMenu label="Menu" items={menuItems} />
          </div>
        </div>
      </div>
    </div>
  );
}
