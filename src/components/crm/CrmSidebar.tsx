"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CRM_NAV } from "@/config/crm-nav";
import { cn } from "@/lib/utils";

export function CrmSidebar() {
  const pathname = usePathname();

  return (
    <aside className="flex w-56 shrink-0 flex-col border-r border-[#E5E5E5] bg-[#FAFAFA]">
      <div className="border-b border-[#E5E5E5] px-4 py-5">
        <p className="text-sm font-semibold text-[#111111]">KATOSIK OS</p>
      </div>

      <nav className="flex flex-col gap-1 p-3">
        {CRM_NAV.map((item) => {
          const isActive =
            item.href === "/crm"
              ? pathname === "/crm"
              : pathname === item.href || pathname.startsWith(`${item.href}/`);

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "rounded px-3 py-2 text-sm text-[#111111]",
                isActive && "bg-[#EEEEEE] font-medium"
              )}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
