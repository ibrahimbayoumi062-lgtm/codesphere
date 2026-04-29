"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { useLocale } from "@/hooks/use-locale";
import {
  LayoutDashboard,
  BookOpen,
  Code2,
  Bot,
  Users,
  Map,
  Trophy,
  FolderKanban,
  Award,
  User,
  Settings,
  Shield,
  X,
} from "lucide-react";

interface SidebarProps {
  open: boolean;
  onClose: () => void;
}

const navItems = [
  { href: "/dashboard", icon: LayoutDashboard, labelKey: "nav.dashboard" },
  { href: "/courses", icon: BookOpen, labelKey: "nav.courses" },
  { href: "/editor", icon: Code2, labelKey: "nav.editor" },
  { href: "/ai-assistant", icon: Bot, labelKey: "nav.aiAssistant" },
  { href: "/community", icon: Users, labelKey: "nav.community" },
  { href: "/roadmaps", icon: Map, labelKey: "nav.roadmaps" },
  { href: "/leaderboard", icon: Trophy, labelKey: "nav.leaderboard" },
  { href: "/projects", icon: FolderKanban, labelKey: "nav.projects" },
  { href: "/certificates", icon: Award, labelKey: "nav.certificates" },
  { href: "/profile", icon: User, labelKey: "nav.profile" },
  { href: "/settings", icon: Settings, labelKey: "nav.settings" },
];

export function Sidebar({ open, onClose }: SidebarProps) {
  const pathname = usePathname();
  const { t } = useLocale();

  return (
    <>
      {open && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={onClose}
        />
      )}
      <aside
        className={cn(
          "fixed top-0 z-50 flex h-full w-64 flex-col border-r border-gray-200 bg-white transition-transform duration-300 dark:border-gray-800 dark:bg-gray-950 lg:static lg:z-auto lg:translate-x-0",
          open ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="flex h-16 items-center justify-between border-b border-gray-200 px-4 dark:border-gray-800">
          <Link href="/dashboard" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600">
              <Code2 className="h-5 w-5 text-white" />
            </div>
            <span className="text-lg font-bold text-gray-900 dark:text-white">
              CodeSphere
            </span>
          </Link>
          <button
            onClick={onClose}
            className="rounded-lg p-1 hover:bg-gray-100 dark:hover:bg-gray-800 lg:hidden"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto p-3">
          <ul className="space-y-1">
            {navItems.map((item) => {
              const isActive = pathname === item.href || pathname?.startsWith(item.href + "/");
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={onClose}
                    className={cn(
                      "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                      isActive
                        ? "bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-400"
                        : "text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800"
                    )}
                  >
                    <item.icon className="h-5 w-5 shrink-0" />
                    {t(item.labelKey)}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="mt-4 border-t border-gray-200 pt-4 dark:border-gray-800">
            <Link
              href="/admin"
              onClick={onClose}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                pathname?.startsWith("/admin")
                  ? "bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-400"
                  : "text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800"
              )}
            >
              <Shield className="h-5 w-5 shrink-0" />
              {t("nav.admin")}
            </Link>
          </div>
        </nav>
      </aside>
    </>
  );
}
