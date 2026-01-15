"use client";

import { AppSidebar } from "@/components/app-sidebar";
import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import AdminHeader from "@/features/admin/presentation/adminHeader";
import AdminSidebar from "@/features/admin/presentation/adminSidebar";


export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
            <SidebarTrigger className="ml-1" />

        <main className="p-6 overflow-auto">
          {children}
        </main>
      </SidebarInset>
    </SidebarProvider>

  );
}
