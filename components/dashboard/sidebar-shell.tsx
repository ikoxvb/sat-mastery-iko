"use client";

import { Menu, BookOpen, Calculator, Home, LineChart, Shield, Target, Type } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const items = [
  { href: "/dashboard", label: "Home", icon: Home },
  { href: "/dashboard/practice", label: "Practice", icon: Target },
  { href: "/dashboard/question-bank", label: "Question Bank", icon: BookOpen },
  { href: "/dashboard/vocabulary", label: "Vocabulary", icon: Type },
  { href: "/dashboard/performance", label: "Performance", icon: LineChart },
  { href: "/dashboard/score-predictor", label: "Score Predictor", icon: Calculator },
];

export function SidebarShell({
  children,
  userName,
  authSlot,
  isAdmin = false,
}: {
  children: React.ReactNode;
  userName: string | null;
  authSlot: React.ReactNode;
  isAdmin?: boolean;
}) {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const navItems = isAdmin ? [...items, { href: "/dashboard/admin", label: "Admin", icon: Shield }] : items;

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <div className="flex min-h-screen">
        <aside
          className={`border-r border-slate-200 bg-white shadow-sm transition-all duration-200 ${
            collapsed ? "w-0 overflow-hidden lg:w-24" : "w-80"
          }`}
        >
          <div className="flex h-full flex-col justify-between p-5">
            <div>
              <div className="flex items-center justify-between gap-3">
                {!collapsed && (
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-500">SAT Mastery</p>
                    <h1 className="mt-2 text-2xl font-bold">Prep Platform</h1>
                  </div>
                )}
                <button
                  onClick={() => setCollapsed((value) => !value)}
                  className="rounded-2xl bg-slate-100 p-3 text-slate-700 hover:bg-slate-200"
                  aria-label="Collapse Sidebar"
                >
                    <Menu className="h-5 w-5" />
                  </button>
                </div>

              {!collapsed && (
                <div className="mt-6 rounded-3xl bg-slate-950 p-5 text-white">
                  <p className="text-sm text-slate-300">{userName ? `Hello, ${userName}` : "Hello"}</p>
                  <p className="mt-2 text-lg font-semibold">Focus mode available</p>
                  <p className="mt-2 text-sm text-slate-300">
                    Collapse the sidebar whenever you want a cleaner full-screen solving experience.
                  </p>
                </div>
              )}

              <nav className="mt-6 space-y-2">
                {navItems.map((item) => {
                  const active = pathname === item.href;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={`flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold transition ${
                        active ? "bg-slate-900 text-white" : "text-slate-600 hover:bg-slate-100"
                      }`}
                    >
                      <item.icon className="h-4 w-4" />
                      {!collapsed && item.label}
                    </Link>
                  );
                })}
              </nav>
            </div>

            {!collapsed && (
              <div className="space-y-4">
                <div className="rounded-3xl bg-slate-950 p-5 text-white">
                  <p className="text-sm uppercase tracking-[0.2em] text-slate-300">Upgrade to Pro</p>
                  <p className="mt-3 text-3xl font-bold">$25</p>
                  <p className="mt-2 text-sm text-slate-300">Two-week tutoring plan with direct support.</p>
                  <a
                    href="https://t.me/ikxvb"
                    target="_blank"
                    className="mt-5 inline-flex w-full items-center justify-center rounded-2xl bg-white px-4 py-3 text-sm font-semibold text-slate-900"
                  >
                    Contact Tutor
                  </a>
                </div>
                {authSlot}
              </div>
            )}
          </div>
        </aside>

        <div className="flex-1 p-4 sm:p-6 lg:p-8">{children}</div>
      </div>
    </div>
  );
}
