export const CRM_NAV = [
  { label: "Dashboard", href: "/crm" },
  { label: "Лиды", href: "/crm/leads" },
  { label: "Компании", href: "/crm/companies" },
  { label: "Задачи", href: "/crm/tasks" },
  { label: "Telegram", href: "/crm/telegram" },
  { label: "Настройки", href: "/crm/settings" },
] as const;

export function getCrmPageTitle(pathname: string): string {
  const item = CRM_NAV.find(
    (entry) =>
      entry.href === pathname ||
      (entry.href !== "/crm" && pathname.startsWith(`${entry.href}/`))
  );

  if (item) {
    return item.label;
  }

  if (pathname === "/crm" || pathname.startsWith("/crm/")) {
    return "Dashboard";
  }

  return "CRM";
}
