"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useLocale } from "@/hooks/use-locale";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { formatDuration } from "@/lib/utils";
import { Clock, Users, BookOpen, Search } from "lucide-react";

interface Course {
  id: string;
  title: string;
  titleAr: string;
  titleDe: string;
  slug: string;
  description: string;
  descriptionAr: string;
  descriptionDe: string;
  category: string;
  difficulty: string;
  duration: number;
  _count: { lessons: number; enrollments: number };
}

const categoryIcons: Record<string, string> = {
  python: "🐍",
  "html-css": "🌐",
  javascript: "⚡",
  cpp: "⚙️",
  "ai-engineering": "🤖",
  "ui-ux": "🎨",
  "data-science": "📊",
  freelancing: "💼",
  "soft-skills": "💡",
  "game-dev": "🎮",
  cybersecurity: "🔒",
  "app-dev": "📱",
  "ai-tools": "🧠",
  "content-creation": "✍️",
};

const categoryColors: Record<string, string> = {
  python: "from-blue-500 to-blue-700",
  "html-css": "from-orange-400 to-red-500",
  javascript: "from-yellow-400 to-yellow-600",
  cpp: "from-purple-500 to-purple-700",
  "ai-engineering": "from-green-500 to-teal-600",
  "ui-ux": "from-pink-400 to-pink-600",
  "data-science": "from-emerald-500 to-emerald-700",
  freelancing: "from-amber-400 to-amber-600",
  "soft-skills": "from-teal-400 to-teal-600",
  "game-dev": "from-red-500 to-red-700",
  cybersecurity: "from-slate-500 to-slate-700",
  "app-dev": "from-cyan-500 to-cyan-700",
  "ai-tools": "from-violet-500 to-violet-700",
  "content-creation": "from-rose-400 to-rose-600",
};

export default function CoursesPage() {
  const { t, getLocalized } = useLocale();
  const [courses, setCourses] = useState<Course[]>([]);
  const [search, setSearch] = useState("");
  const [difficulty, setDifficulty] = useState("all");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/courses")
      .then((r) => r.json())
      .then((data) => {
        setCourses(data.courses || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const filtered = courses.filter((c) => {
    const matchesSearch = c.title.toLowerCase().includes(search.toLowerCase()) ||
      c.description.toLowerCase().includes(search.toLowerCase());
    const matchesDifficulty = difficulty === "all" || c.difficulty === difficulty;
    return matchesSearch && matchesDifficulty;
  });

  const difficulties = ["all", "beginner", "intermediate", "advanced"];

  return (
    <div className="animate-fade-in space-y-6">
      <div>
        <h1 className="text-2xl font-bold sm:text-3xl">{t("courses.title")}</h1>
        <p className="mt-1 text-gray-600 dark:text-gray-400">
          All courses are free and unlocked. Start learning now!
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t("courses.search")}
            className="pl-10"
          />
        </div>
        <div className="flex gap-2">
          {difficulties.map((d) => (
            <Button
              key={d}
              variant={difficulty === d ? "primary" : "secondary"}
              size="sm"
              onClick={() => setDifficulty(d)}
            >
              {d === "all" ? t("courses.all") : t(`courses.${d}`)}
            </Button>
          ))}
        </div>
      </div>

      {/* Course Grid */}
      {loading ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="h-64 animate-pulse rounded-xl bg-gray-200 dark:bg-gray-800" />
          ))}
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((course) => (
            <Link key={course.id} href={`/courses/${course.slug}`}>
              <Card className="group h-full cursor-pointer overflow-hidden transition-all hover:shadow-lg">
                <div className={`bg-gradient-to-r ${categoryColors[course.category] || "from-gray-500 to-gray-700"} px-6 py-8 text-white`}>
                  <span className="text-3xl">{categoryIcons[course.category] || "📚"}</span>
                  <h3 className="mt-3 text-lg font-bold">
                    {getLocalized(course.title, course.titleAr, course.titleDe)}
                  </h3>
                  <Badge variant="info" className="mt-2 bg-white/20 text-white">
                    {t(`courses.${course.difficulty}`)}
                  </Badge>
                </div>
                <CardContent className="space-y-3">
                  <p className="text-sm text-gray-600 line-clamp-2 dark:text-gray-400">
                    {getLocalized(course.description, course.descriptionAr, course.descriptionDe)}
                  </p>
                  <div className="flex items-center gap-4 text-xs text-gray-500">
                    <span className="flex items-center gap-1">
                      <BookOpen className="h-3.5 w-3.5" />
                      {course._count.lessons} {t("courses.lessons")}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" />
                      {formatDuration(course.duration)}
                    </span>
                    <span className="flex items-center gap-1">
                      <Users className="h-3.5 w-3.5" />
                      {course._count.enrollments}
                    </span>
                  </div>
                  <div className="flex items-center justify-between pt-2">
                    <Badge variant="success">{t("courses.free")}</Badge>
                    <Button size="sm">{t("courses.enroll")}</Button>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      )}

      {!loading && filtered.length === 0 && (
        <div className="py-12 text-center text-gray-500">
          No courses found matching your criteria.
        </div>
      )}
    </div>
  );
}
