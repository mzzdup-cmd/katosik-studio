import { AuthProvider } from "@/context/AuthProvider";
import { CrmLayout } from "@/components/crm/CrmLayout";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      <CrmLayout>{children}</CrmLayout>
    </AuthProvider>
  );
}
