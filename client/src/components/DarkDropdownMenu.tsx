import * as React from "react";
import * as DropdownMenuPrimitive from "@radix-ui/react-dropdown-menu";
import { ChevronDown, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export interface DarkDropdownMenuItem {
  label: string;
  icon?: LucideIcon;
  shortcut?: string;
  danger?: boolean;
  disabled?: boolean;
  separatorBefore?: boolean;
  onSelect?: () => void;
}

export interface DarkDropdownMenuProps {
  label: string;
  items: DarkDropdownMenuItem[];
  className?: string;
  triggerClassName?: string;
  contentClassName?: string;
}

/**
 * Dark-mode dropdown menu with animated open/close transitions.
 *
 * Built on Radix DropdownMenu so Escape-to-close, outside-click dismissal,
 * ArrowUp/ArrowDown/Enter navigation and ARIA attributes work out of the box.
 * Only opacity/transform are animated, which keeps the interaction on the
 * compositor and avoids layout thrashing.
 */
export function DarkDropdownMenu({
  label,
  items,
  className,
  triggerClassName,
  contentClassName,
}: DarkDropdownMenuProps) {
  const [open, setOpen] = React.useState(false);

  return (
    <DropdownMenuPrimitive.Root
      open={open}
      onOpenChange={setOpen}
      modal={false}
    >
      <DropdownMenuPrimitive.Trigger asChild>
        <button
          type="button"
          data-testid="dark-dropdown-trigger"
          className={cn(
            "group inline-flex select-none items-center justify-center gap-2 rounded-xl border border-white/10",
            "bg-[#1c1c1c] px-4 py-2.5 text-sm font-medium text-zinc-100",
            "shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06),0_10px_24px_-12px_rgba(0,0,0,0.9)]",
            "transition-[transform,background-color,border-color,box-shadow] duration-150 ease-out",
            "hover:border-white/15 hover:bg-[#242424]",
            "active:scale-[0.97]",
            "data-[state=open]:border-white/15 data-[state=open]:bg-[#242424]",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/35 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0d0d0d]",
            "motion-reduce:transition-none motion-reduce:active:scale-100",
            triggerClassName
          )}
        >
          <span>{label}</span>
          <ChevronDown
            aria-hidden="true"
            className={cn(
              "h-4 w-4 text-zinc-400 transition-transform duration-200 ease-out",
              "motion-reduce:transition-none",
              open && "rotate-180"
            )}
          />
        </button>
      </DropdownMenuPrimitive.Trigger>

      <DropdownMenuPrimitive.Portal>
        <DropdownMenuPrimitive.Content
          align="center"
          side="bottom"
          sideOffset={8}
          collisionPadding={8}
          avoidCollisions
          className={cn(
            "dark-menu-content z-50 min-w-[var(--radix-dropdown-menu-trigger-width)] origin-top overflow-hidden",
            "rounded-xl border border-white/10 bg-[#141414]/95 p-1.5 text-zinc-200 backdrop-blur-md",
            "shadow-[0_18px_44px_-14px_rgba(0,0,0,0.9),0_3px_10px_rgba(0,0,0,0.45)]",
            contentClassName
          )}
        >
          {items.map((item, index) => {
            const Icon = item.icon;
            return (
              <React.Fragment key={`${item.label}-${index}`}>
                {item.separatorBefore && (
                  <DropdownMenuPrimitive.Separator className="-mx-1 my-1 h-px bg-white/10" />
                )}
                <DropdownMenuPrimitive.Item
                  disabled={item.disabled}
                  onSelect={item.onSelect}
                  className={cn(
                    "group/item relative flex cursor-pointer select-none items-center gap-2.5 rounded-lg px-3 py-2 text-sm outline-none",
                    "transition-colors duration-100 data-[disabled]:pointer-events-none data-[disabled]:opacity-40",
                    item.danger
                      ? "text-red-300 focus:bg-red-500/15 focus:text-red-200 data-[highlighted]:bg-red-500/15 data-[highlighted]:text-red-200"
                      : "text-zinc-300 focus:bg-white/10 focus:text-white data-[highlighted]:bg-white/10 data-[highlighted]:text-white"
                  )}
                >
                  {Icon && (
                    <Icon
                      aria-hidden="true"
                      className={cn(
                        "h-4 w-4 shrink-0 transition-colors duration-100",
                        item.danger
                          ? "text-red-300/80 group-data-[highlighted]/item:text-red-200"
                          : "text-zinc-500 group-data-[highlighted]/item:text-zinc-200"
                      )}
                    />
                  )}
                  <span className="flex-1">{item.label}</span>
                  {item.shortcut && (
                    <span className="text-xs tracking-widest text-zinc-500">
                      {item.shortcut}
                    </span>
                  )}
                </DropdownMenuPrimitive.Item>
              </React.Fragment>
            );
          })}
        </DropdownMenuPrimitive.Content>
      </DropdownMenuPrimitive.Portal>
    </DropdownMenuPrimitive.Root>
  );
}
