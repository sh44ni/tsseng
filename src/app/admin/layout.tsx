"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, MessageSquare, Mail, BarChart3, Settings, LogOut, Menu, ChevronLeft } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import "@/app/globals.css";

const sidebarLinks = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/contacts", label: "Contacts", icon: Mail },
  { href: "/admin/chats", label: "Chat Logs", icon: MessageSquare },
  { href: "/admin/analytics", label: "Analytics", icon: BarChart3 },
  { href: "/admin/settings", label: "Settings", icon: Settings },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-background text-foreground font-sans antialiased flex">
        {/* Sidebar */}
        <aside className={cn(
          "fixed inset-y-0 start-0 z-40 flex flex-col border-e border-white/10 bg-navy-dark transition-all duration-300",
          collapsed ? "w-16" : "w-56"
        )}>
          <div className="flex items-center gap-2 p-4 border-b border-white/10">
            <img src="/favicon.svg" alt="TSS" className="h-8 w-8 shrink-0" />
            {!collapsed && <span className="text-sm font-bold">TSS <span className="text-orange">Admin</span></span>}
          </div>

          <nav className="flex-1 p-2 space-y-1">
            {sidebarLinks.map((link) => {
              const Icon = link.icon;
              const active = pathname === link.href;
              return (
                <Link key={link.href} href={link.href} className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium transition-colors",
                  active ? "bg-orange/10 text-orange" : "text-muted-foreground hover:bg-white/5 hover:text-foreground"
                )}>
                  <Icon className="h-4 w-4 shrink-0" />
                  {!collapsed && <span>{link.label}</span>}
                </Link>
              );
            })}
          </nav>

          <div className="p-2 border-t border-white/10">
            <button onClick={() => setCollapsed(!collapsed)} className="flex items-center gap-3 px-3 py-2.5 rounded-md text-sm text-muted-foreground hover:bg-white/5 w-full">
              <ChevronLeft className={cn("h-4 w-4 transition-transform", collapsed && "rotate-180")} />
              {!collapsed && <span>Collapse</span>}
            </button>
          </div>
        </aside>

        {/* Main content */}
        <main className={cn("flex-1 transition-all duration-300", collapsed ? "ms-16" : "ms-56")}>
          <div className="p-6 sm:p-8">
            {children}
          </div>
        </main>
      </body>
    </html>
  );
}
