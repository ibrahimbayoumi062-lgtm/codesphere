"use client";

import { useState } from "react";
import Link from "next/link";
import { useLocale } from "@/hooks/use-locale";
import { Card, CardContent } from "@/components/ui/card";
import { ProgressBar } from "@/components/ui/progress-bar";
import {
  Zap,
  Trophy,
  Flame,
  BookOpen,
  ArrowRight,
  Target,
} from "lucide-react";

interface UserStats {
  xp: number;
  level: number;
  streak: number;
  enrolledCourses: number;
  completedLessons: number;
}

function getInitialDashboardData() {
  if (typeof window === "undefined") {
    return {
      user: { name: "Learner", xp: 250, level: 3, streak: 5 },
      stats: { xp: 250, level: 3, streak: 5, enrolledCourses: 3, completedLessons: 12 } as UserStats,
    };
  }
  const userData = localStorage.getItem("codesphere-user");
  if (userData) {
    const parsed = JSON.parse(userData);
    return {
      user: parsed,
      stats: {
        xp: parsed.xp || 250, level: parsed.level || 3, streak: parsed.streak || 5,
        enrolledCourses: 3, completedLessons: 12,
      } as UserStats,
    };
  }
  return {
    user: { name: "Learner", xp: 250, level: 3, streak: 5 },
    stats: { xp: 250, level: 3, streak: 5, enrolledCourses: 3, completedLessons: 12 } as UserStats,
  };
}

export default function DashboardPage() {
  const { t } = useLocale();
  const [data] = useState(getInitialDashboardData);
  const user = data.user;
  const stats = data.stats;

  const xpProgress = ((stats.xp % 100) / 100) * 100;

  const quickActions = [
    { href: "/courses", icon: BookOpen, label: t("nav.courses"), color: "bg-blue-500" },
    { href: "/editor", icon: Target, label: t("nav.editor"), color: "bg-green-500" },
    { href: "/ai-assistant", icon: Zap, label: t("nav.aiAssistant"), color: "bg-purple-500" },
    { href: "/leaderboard", icon: Trophy, label: t("nav.leaderboard"), color: "bg-orange-500" },
  ];

  const continueCourses = [
    { name: "Python for Beginners", slug: "python-beginners", progress: 65, lessons: 4, icon: "🐍" },
    { name: "JavaScript Essentials", slug: "javascript-essentials", progress: 30, lessons: 1, icon: "⚡" },
    { name: "HTML & CSS Fundamentals", slug: "html-css-fundamentals", progress: 45, lessons: 2, icon: "🌐" },
  ];

  return (
    <div className="animate-fade-in space-y-8">
      {/* Welcome */}
      <div>
        <h1 className="text-2xl font-bold sm:text-3xl">
          {t("dashboard.welcome")}, {user?.name || "Learner"} 👋
        </h1>
        <p className="mt-1 text-gray-600 dark:text-gray-400">
          Keep up the great work on your learning journey!
        </p>
      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardContent className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 dark:bg-blue-900/30">
              <Zap className="h-6 w-6 text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <p className="text-sm text-gray-500">{t("dashboard.xp")}</p>
              <p className="text-2xl font-bold">{stats.xp}</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-100 dark:bg-purple-900/30">
              <Trophy className="h-6 w-6 text-purple-600 dark:text-purple-400" />
            </div>
            <div>
              <p className="text-sm text-gray-500">{t("dashboard.level")}</p>
              <p className="text-2xl font-bold">{stats.level}</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-100 dark:bg-orange-900/30">
              <Flame className="h-6 w-6 text-orange-600 dark:text-orange-400" />
            </div>
            <div>
              <p className="text-sm text-gray-500">{t("dashboard.streak")}</p>
              <p className="text-2xl font-bold">{stats.streak}</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-100 dark:bg-green-900/30">
              <BookOpen className="h-6 w-6 text-green-600 dark:text-green-400" />
            </div>
            <div>
              <p className="text-sm text-gray-500">{t("dashboard.enrolled")}</p>
              <p className="text-2xl font-bold">{stats.enrolledCourses}</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* XP Progress */}
      <Card>
        <CardContent>
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium">Level {stats.level} Progress</span>
            <span className="text-sm text-gray-500">{stats.xp % 100} / 100 XP to Level {stats.level + 1}</span>
          </div>
          <ProgressBar value={xpProgress} color="purple" />
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {quickActions.map((action) => (
          <Link key={action.href} href={action.href}>
            <Card className="group cursor-pointer transition-all hover:shadow-md">
              <CardContent className="flex flex-col items-center gap-3 py-6">
                <div className={`rounded-xl ${action.color} p-3`}>
                  <action.icon className="h-6 w-6 text-white" />
                </div>
                <span className="text-sm font-medium">{action.label}</span>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      {/* Continue Learning */}
      <div>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-bold">{t("dashboard.continueLearn")}</h2>
          <Link href="/courses" className="flex items-center gap-1 text-sm text-blue-600 hover:text-blue-700">
            View all <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {continueCourses.map((course) => (
            <Link key={course.slug} href={`/courses/${course.slug}`}>
              <Card className="group cursor-pointer transition-all hover:shadow-md">
                <CardContent className="space-y-3">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{course.icon}</span>
                    <div className="flex-1">
                      <h3 className="font-semibold group-hover:text-blue-600">{course.name}</h3>
                      <p className="text-xs text-gray-500">{course.lessons} {t("courses.lessons")}</p>
                    </div>
                  </div>
                  <ProgressBar value={course.progress} showLabel />
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
