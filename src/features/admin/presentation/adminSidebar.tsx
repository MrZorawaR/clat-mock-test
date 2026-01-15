"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BarChart3, Users, BookOpen, FileText, Layers
} from "lucide-react";

const menuItems = [
  { name: "Dashboard", icon: BarChart3, path: "/admin" },
  { name: "Users", icon: Users, path: "/admin/users" },
  { name: "Subjects", icon: Layers, path: "/admin/subjects" },
  { name: "Tests", icon: FileText, path: "/admin/tests" },
  { name: "Questions", icon: BookOpen, path: "/admin/questions" },
];

export default function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 bg-black text-white flex flex-col">
      <div className="px-6 py-5 text-xl font-bold border-b border-white/10">
        CLAT Adminz
      </div>

      <nav className="flex-1 p-4 space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;

          const active =
            item.path === "/admin"
              ? pathname === "/admin"
              : pathname.startsWith(item.path);

          return (
            <Link
              key={item.path}
              href={item.path}
              className={`flex items-center gap-3 px-4 py-2 rounded-lg transition ${active
                  ? "bg-white text-black font-semibold"
                  : "text-white/80 hover:bg-white/10"
                }`}
            >
              <Icon size={18} />
              {item.name}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
