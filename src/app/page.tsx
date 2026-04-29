"use client";

import Link from "next/link";
import { useLocale } from "@/hooks/use-locale";
import { useTheme } from "@/hooks/use-theme";
import {
  Code2,
  BookOpen,
  Bot,
  Award,
  ArrowRight,
  Sun,
  Moon,
  Monitor,
  Play,
  CheckCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Locale } from "@/types";

export default function HomePage() {
  const { t, locale, setLocale } = useLocale();
  const { theme, setTheme } = useTheme();

  const features = [
    { icon: BookOpen, title: t("home.feat1Title"), desc: t("home.feat1Desc"), color: "bg-blue-500" },
    { icon: Bot, title: t("home.feat2Title"), desc: t("home.feat2Desc"), color: "bg-purple-500" },
    { icon: Code2, title: t("home.feat3Title"), desc: t("home.feat3Desc"), color: "bg-green-500" },
    { icon: Award, title: t("home.feat4Title"), desc: t("home.feat4Desc"), color: "bg-orange-500" },
  ];

  const stats = [
    { value: "15+", label: t("home.coursesAvailable") },
    { value: "10K+", label: t("home.studentsLearning") },
    { value: "50K+", label: t("home.lessonsCompleted") },
  ];

  const languages: { code: Locale; label: string }[] = [
    { code: "en", label: "EN" },
    { code: "ar", label: "عر" },
    { code: "de", label: "DE" },
  ];

  return (
    <div className="min-h-screen">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 border-b border-gray-200 bg-white/80 backdrop-blur-md dark:border-gray-800 dark:bg-gray-950/80">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600">
              <Code2 className="h-5 w-5 text-white" />
            </div>
            <span className="text-xl font-bold">CodeSphere</span>
          </Link>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setTheme(theme === "dark" ? "light" : theme === "light" ? "system" : "dark")}
              className="rounded-lg p-2 hover:bg-gray-100 dark:hover:bg-gray-800"
            >
              {theme === "dark" ? <Moon className="h-5 w-5" /> : theme === "light" ? <Sun className="h-5 w-5" /> : <Monitor className="h-5 w-5" />}
            </button>
            <div className="flex items-center rounded-lg border border-gray-200 dark:border-gray-700">
              {languages.map((lang) => (
                <button
                  key={lang.code}
                  onClick={() => setLocale(lang.code)}
                  className={`px-2 py-1 text-xs font-medium ${locale === lang.code ? "bg-blue-600 text-white" : "hover:bg-gray-100 dark:hover:bg-gray-800"} ${lang.code === "en" ? "rounded-l-lg" : lang.code === "de" ? "rounded-r-lg" : ""}`}
                >
                  {lang.label}
                </button>
              ))}
            </div>
            <Link href="/login">
              <Button variant="ghost" size="sm">{t("nav.login")}</Button>
            </Link>
            <Link href="/signup">
              <Button size="sm">{t("nav.signup")}</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative overflow-hidden py-20 sm:py-32">
        <div className="absolute inset-0 -z-10">
          <div className="absolute left-1/2 top-0 -translate-x-1/2 h-[600px] w-[600px] rounded-full bg-blue-500/10 blur-3xl" />
          <div className="absolute right-0 top-1/2 h-[400px] w-[400px] rounded-full bg-purple-500/10 blur-3xl" />
        </div>
        <div className="mx-auto max-w-7xl px-4 text-center">
          <div className="animate-fade-in">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-1.5 text-sm text-blue-700 dark:border-blue-800 dark:bg-blue-950 dark:text-blue-400">
              <Play className="h-3.5 w-3.5" />
              Free & Open for Everyone
            </div>
            <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl lg:text-7xl">
              {t("home.title")}
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-600 dark:text-gray-400">
              {t("home.subtitle")}
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link href="/signup">
                <Button size="lg" className="gap-2 text-base">
                  {t("home.cta")}
                  <ArrowRight className="h-5 w-5" />
                </Button>
              </Link>
              <Link href="/courses">
                <Button variant="outline" size="lg" className="text-base">
                  {t("nav.courses")}
                </Button>
              </Link>
            </div>
          </div>

          {/* Stats */}
          <div className="mx-auto mt-20 grid max-w-3xl grid-cols-3 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-3xl font-bold text-blue-600 dark:text-blue-400">
                  {stat.value}
                </p>
                <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="border-t border-gray-200 bg-gray-50 py-20 dark:border-gray-800 dark:bg-gray-900/50">
        <div className="mx-auto max-w-7xl px-4">
          <h2 className="text-center text-3xl font-bold">{t("home.features")}</h2>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feat) => (
              <div
                key={feat.title}
                className="group rounded-xl border border-gray-200 bg-white p-6 transition-all hover:shadow-lg dark:border-gray-800 dark:bg-gray-900"
              >
                <div className={`mb-4 inline-flex rounded-lg ${feat.color} p-3`}>
                  <feat.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-lg font-semibold">{feat.title}</h3>
                <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                  {feat.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Course Preview */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4">
          <h2 className="text-center text-3xl font-bold">{t("nav.courses")}</h2>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {[
              { name: "Python", color: "from-blue-500 to-blue-700", icon: "🐍" },
              { name: "JavaScript", color: "from-yellow-400 to-yellow-600", icon: "⚡" },
              { name: "HTML & CSS", color: "from-orange-400 to-red-500", icon: "🌐" },
              { name: "C++", color: "from-purple-500 to-purple-700", icon: "⚙️" },
              { name: "AI Engineering", color: "from-green-500 to-teal-600", icon: "🤖" },
              { name: "UI/UX Design", color: "from-pink-400 to-pink-600", icon: "🎨" },
              { name: "Data Science", color: "from-emerald-500 to-emerald-700", icon: "📊" },
              { name: "Freelancing", color: "from-amber-400 to-amber-600", icon: "💼" },
              { name: "Game Development", color: "from-red-500 to-red-700", icon: "🎮" },
              { name: "Cybersecurity", color: "from-slate-500 to-slate-700", icon: "🔒" },
              { name: "App Development", color: "from-cyan-500 to-cyan-700", icon: "📱" },
              { name: "AI Tools", color: "from-violet-500 to-violet-700", icon: "🧠" },
              { name: "Content Creation", color: "from-rose-400 to-rose-600", icon: "✍️" },
              { name: "Soft Skills", color: "from-teal-400 to-teal-600", icon: "💡" },
              { name: "Advanced Python", color: "from-indigo-500 to-indigo-700", icon: "🚀" },
            ].map((course) => (
              <Link
                key={course.name}
                href="/courses"
                className="group overflow-hidden rounded-xl border border-gray-200 bg-white transition-all hover:shadow-lg dark:border-gray-800 dark:bg-gray-900"
              >
                <div className={`bg-gradient-to-r ${course.color} px-6 py-8 text-white`}>
                  <span className="text-4xl">{course.icon}</span>
                  <h3 className="mt-3 text-xl font-bold">{course.name}</h3>
                </div>
                <div className="flex items-center justify-between px-6 py-4">
                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <CheckCircle className="h-4 w-4" />
                    All lessons free
                  </div>
                  <ArrowRight className="h-4 w-4 text-gray-400 transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-gray-200 bg-gradient-to-r from-blue-600 to-purple-600 py-20 text-white dark:border-gray-800">
        <div className="mx-auto max-w-3xl px-4 text-center">
          <h2 className="text-3xl font-bold">Ready to start your digital career?</h2>
          <p className="mt-4 text-lg text-blue-100">
            Join thousands of learners mastering programming, design, AI, freelancing, and more.
          </p>
          <Link href="/signup">
            <Button size="lg" className="mt-8 bg-white text-blue-600 hover:bg-gray-100">
              {t("home.cta")}
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-200 bg-gray-50 py-12 dark:border-gray-800 dark:bg-gray-900/50">
        <div className="mx-auto max-w-7xl px-4">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600">
                <Code2 className="h-5 w-5 text-white" />
              </div>
              <span className="text-lg font-bold">CodeSphere</span>
            </div>
            <p className="text-sm text-gray-500">
              &copy; 2025 CodeSphere. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
