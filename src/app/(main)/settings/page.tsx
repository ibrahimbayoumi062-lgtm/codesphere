"use client";

import { useLocale } from "@/hooks/use-locale";
import { useTheme } from "@/hooks/use-theme";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Sun, Moon, Monitor, Globe } from "lucide-react";
import type { Locale } from "@/types";

export default function SettingsPage() {
  const { t, locale, setLocale } = useLocale();
  const { theme, setTheme } = useTheme();

  const themes = [
    { value: "light" as const, label: t("settings.light"), icon: Sun },
    { value: "dark" as const, label: t("settings.dark"), icon: Moon },
    { value: "system" as const, label: t("settings.system"), icon: Monitor },
  ];

  const languages: { code: Locale; label: string }[] = [
    { code: "en", label: "English" },
    { code: "ar", label: "العربية (Arabic)" },
    { code: "de", label: "Deutsch (German)" },
  ];

  return (
    <div className="animate-fade-in mx-auto max-w-2xl space-y-6">
      <h1 className="text-2xl font-bold">{t("settings.title")}</h1>

      {/* Theme */}
      <Card>
        <CardHeader>
          <h2 className="font-bold">{t("settings.theme")}</h2>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-3 gap-3">
            {themes.map((th) => (
              <button
                key={th.value}
                onClick={() => setTheme(th.value)}
                className={`flex flex-col items-center gap-2 rounded-lg border p-4 transition-all ${
                  theme === th.value
                    ? "border-blue-500 bg-blue-50 dark:bg-blue-950"
                    : "border-gray-200 hover:border-gray-300 dark:border-gray-700"
                }`}
              >
                <th.icon className="h-6 w-6" />
                <span className="text-sm font-medium">{th.label}</span>
              </button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Language */}
      <Card>
        <CardHeader>
          <h2 className="font-bold flex items-center gap-2">
            <Globe className="h-5 w-5" />
            {t("settings.language")}
          </h2>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {languages.map((lang) => (
              <button
                key={lang.code}
                onClick={() => setLocale(lang.code)}
                className={`flex w-full items-center justify-between rounded-lg border p-4 transition-all ${
                  locale === lang.code
                    ? "border-blue-500 bg-blue-50 dark:bg-blue-950"
                    : "border-gray-200 hover:border-gray-300 dark:border-gray-700"
                }`}
              >
                <span className="font-medium">{lang.label}</span>
                {locale === lang.code && (
                  <span className="text-sm text-blue-600">Active</span>
                )}
              </button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Notifications */}
      <Card>
        <CardHeader>
          <h2 className="font-bold">{t("settings.notifications")}</h2>
        </CardHeader>
        <CardContent className="space-y-4">
          {["Learning reminders", "Progress updates", "Community mentions", "New courses"].map((notif) => (
            <label key={notif} className="flex items-center justify-between">
              <span className="text-sm">{notif}</span>
              <input type="checkbox" defaultChecked className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500" />
            </label>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
