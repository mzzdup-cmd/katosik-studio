"use client";

import { useEffect, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthProvider";
import { CrmHeader } from "@/components/crm/CrmHeader";
import { CrmSidebar } from "@/components/crm/CrmSidebar";

export function CrmLayout({ children }: { children: ReactNode }) {
  const router = useRouter();
  const { user, loading } = useAuth();

  useEffect(() => {
    if (!loading && !user) {
      router.replace("/login");
    }
  }, [loading, user, router]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#FFFFFF] text-sm text-[#505050]">
        Загрузка...
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <div className="flex min-h-screen bg-[#FFFFFF] text-[#111111]">
      <CrmSidebar />

      <div className="flex min-h-screen flex-1 flex-col">
        <CrmHeader />
        <main className="flex-1 p-6">{children}</main>
      </div>
    </div>
  );
}
