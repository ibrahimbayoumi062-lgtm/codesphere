"use client";

import { useState } from "react";
import Link from "next/link";
import { useLocale } from "@/hooks/use-locale";
import { useTheme } from "@/hooks/use-theme";
import { Avatar } from "@/components/ui/avatar";
import {
  Menu,
  Bell,
  Sun,
  Moon,
  Monitor,
  Globe,
  LogOut,
  LogIn,
  ChevronDown,
} from "lucide-react";
import type { Locale } from "@/types";

interface HeaderProps {
  onMenuClick: () => void;
  user?: { name?: string | null; email?: string | null; image?: string | null } | null;
}

export function Header({ onMenuClick, user }: HeaderProps) {
  const { t, locale, setLocale } = useLocale();
  const { theme, setTheme } = useTheme();
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showLangMenu, setShowLangMenu] = useState(false);

  const languages: { code: Locale; label: string }[] = [
    { code: "en", label: "English" },
    { code: "ar", label: "العربية" },
    { code: "de", label: "Deutsch" },
  ];

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-gray-200 bg-white/80 px-4 backdrop-blur-md dark:border-gray-800 dark:bg-gray-950/80">
      <button
        onClick={onMenuClick}
        className="rounded-lg p-2 hover:bg-gray-100 dark:hover:bg-gray-800 lg:hidden"
      >
        <Menu className="h-5 w-5" />
      </button>

      <div className="flex-1" />

      <div className="flex items-center gap-2">
        {/* Theme Toggle */}
        <button
          onClick={() =>
            setTheme(theme === "dark" ? "light" : theme === "light" ? "system" : "dark")
          }
          className="rounded-lg p-2 hover:bg-gray-100 dark:hover:bg-gray-800"
          title={theme}
        >
          {theme === "dark" ? (
            <Moon className="h-5 w-5" />
          ) : theme === "light" ? (
            <Sun className="h-5 w-5" />
          ) : (
            <Monitor className="h-5 w-5" />
          )}
        </button>

        {/* Language Selector */}
        <div className="relative">
          <button
            onClick={() => setShowLangMenu(!showLangMenu)}
            className="flex items-center gap-1 rounded-lg p-2 hover:bg-gray-100 dark:hover:bg-gray-800"
          >
            <Globe className="h-5 w-5" />
            <span className="hidden text-xs font-medium uppercase sm:inline">
              {locale}
            </span>
          </button>
          {showLangMenu && (
            <div className="absolute right-0 top-full mt-1 w-36 rounded-lg border border-gray-200 bg-white py-1 shadow-lg dark:border-gray-700 dark:bg-gray-900">
              {languages.map((lang) => (
                <button
                  key={lang.code}
                  onClick={() => {
                    setLocale(lang.code);
                    setShowLangMenu(false);
                  }}
                  className={`flex w-full items-center px-4 py-2 text-sm hover:bg-gray-100 dark:hover:bg-gray-800 ${
                    locale === lang.code ? "text-blue-600 font-medium" : ""
                  }`}
                >
                  {lang.label}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Notifications */}
        <Link
          href="/dashboard"
          className="relative rounded-lg p-2 hover:bg-gray-100 dark:hover:bg-gray-800"
        >
          <Bell className="h-5 w-5" />
          <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-red-500" />
        </Link>

        {/* User Menu */}
        {user ? (
          <div className="relative">
            <button
              onClick={() => setShowUserMenu(!showUserMenu)}
              className="flex items-center gap-2 rounded-lg p-1 hover:bg-gray-100 dark:hover:bg-gray-800"
            >
              <Avatar src={user.image} name={user.name} size="sm" />
              <span className="hidden text-sm font-medium sm:inline">
                {user.name}
              </span>
              <ChevronDown className="h-4 w-4" />
            </button>
            {showUserMenu && (
              <div className="absolute right-0 top-full mt-1 w-48 rounded-lg border border-gray-200 bg-white py-1 shadow-lg dark:border-gray-700 dark:bg-gray-900">
                <Link
                  href="/profile"
                  className="flex items-center px-4 py-2 text-sm hover:bg-gray-100 dark:hover:bg-gray-800"
                  onClick={() => setShowUserMenu(false)}
                >
                  {t("nav.profile")}
                </Link>
                <Link
                  href="/settings"
                  className="flex items-center px-4 py-2 text-sm hover:bg-gray-100 dark:hover:bg-gray-800"
                  onClick={() => setShowUserMenu(false)}
                >
                  {t("nav.settings")}
                </Link>
                <hr className="my-1 border-gray-200 dark:border-gray-700" />
                <button
                  onClick={() => {
                    setShowUserMenu(false);
                    window.location.href = "/login";
                  }}
                  className="flex w-full items-center gap-2 px-4 py-2 text-sm text-red-600 hover:bg-gray-100 dark:hover:bg-gray-800"
                >
                  <LogOut className="h-4 w-4" />
                  {t("nav.logout")}
                </button>
              </div>
            )}
          </div>
        ) : (
          <Link
            href="/login"
            className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
          >
            <LogIn className="h-4 w-4" />
            {t("nav.login")}
          </Link>
        )}
      </div>
    </header>
  );
}
