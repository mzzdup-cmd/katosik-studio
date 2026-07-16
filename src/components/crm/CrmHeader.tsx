"use client";

import { usePathname } from "next/navigation";
import { useRouter } from "next/navigation";
import { getCrmPageTitle } from "@/config/crm-nav";
import { useAuth } from "@/context/AuthProvider";
import { signOut } from "@/lib/auth";

export function CrmHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const { user } = useAuth();
  const title = getCrmPageTitle(pathname);

  const handleSignOut = async () => {
    await signOut();
    router.replace("/login");
  };

  return (
    <header className="flex h-14 items-center justify-between border-b border-[#E5E5E5] bg-[#FFFFFF] px-6">
      <h1 className="text-base font-medium text-[#111111]">{title}</h1>

      <div className="flex items-center gap-4">
        <span className="text-sm text-[#505050]">{user?.email ?? ""}</span>
        <button
          type="button"
          onClick={handleSignOut}
          className="rounded border border-[#E5E5E5] px-3 py-1.5 text-sm text-[#111111]"
        >
          Выйти
        </button>
      </div>
    </header>
  );
}
