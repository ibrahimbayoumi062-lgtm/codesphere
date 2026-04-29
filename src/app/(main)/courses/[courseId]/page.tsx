"use client";

import { useState, useEffect, use } from "react";
import Link from "next/link";
import { useLocale } from "@/hooks/use-locale";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ProgressBar } from "@/components/ui/progress-bar";
import {
  PlayCircle,
  Clock,
  ArrowLeft,
} from "lucide-react";

interface Lesson {
  id: string;
  title: string;
  titleAr: string;
  titleDe: string;
  description: string;
  duration: number;
  order: number;
  videoUrl: string | null;
}

interface CourseDetail {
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
  lessons: Lesson[];
}

export default function CourseDetailPage({
  params,
}: {
  params: Promise<{ courseId: string }>;
}) {
  const { courseId } = use(params);
  const { t, getLocalized } = useLocale();
  const [course, setCourse] = useState<CourseDetail | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/courses/${courseId}`)
      .then((r) => r.json())
      .then((data) => {
        setCourse(data.course || null);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [courseId]);

  if (loading) {
    return (
      <div className="animate-pulse space-y-4">
        <div className="h-8 w-64 rounded bg-gray-200 dark:bg-gray-800" />
        <div className="h-40 rounded-xl bg-gray-200 dark:bg-gray-800" />
      </div>
    );
  }

  if (!course) {
    return (
      <div className="py-12 text-center">
        <h2 className="text-xl font-bold">Course not found</h2>
        <Link href="/courses" className="mt-4 inline-block text-blue-600">
          Back to courses
        </Link>
      </div>
    );
  }

  return (
    <div className="animate-fade-in space-y-6">
      <Link
        href="/courses"
        className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-gray-700"
      >
        <ArrowLeft className="h-4 w-4" />
        {t("common.back")}
      </Link>

      {/* Course Header */}
      <div className="rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 p-8 text-white">
        <Badge variant="info" className="bg-white/20 text-white">
          {t(`courses.${course.difficulty}`)}
        </Badge>
        <h1 className="mt-4 text-3xl font-bold">
          {getLocalized(course.title, course.titleAr, course.titleDe)}
        </h1>
        <p className="mt-2 max-w-2xl text-blue-100">
          {getLocalized(course.description, course.descriptionAr, course.descriptionDe)}
        </p>
        <div className="mt-6 flex items-center gap-6 text-sm text-blue-100">
          <span className="flex items-center gap-1">
            <PlayCircle className="h-4 w-4" />
            {course.lessons.length} {t("courses.lessons")}
          </span>
          <span className="flex items-center gap-1">
            <Clock className="h-4 w-4" />
            {Math.round(course.duration / 60)}h
          </span>
        </div>
      </div>

      {/* Progress */}
      <Card>
        <CardContent>
          <div className="flex items-center justify-between mb-2">
            <span className="font-medium">{t("courses.progress")}</span>
            <span className="text-sm text-gray-500">0 / {course.lessons.length} {t("courses.lessons")}</span>
          </div>
          <ProgressBar value={0} color="green" />
        </CardContent>
      </Card>

      {/* Lessons */}
      <Card>
        <CardHeader>
          <h2 className="text-lg font-bold">{t("courses.lessons")}</h2>
        </CardHeader>
        <div className="divide-y divide-gray-200 dark:divide-gray-800">
          {course.lessons.map((lesson, idx) => (
            <Link
              key={lesson.id}
              href={`/courses/${course.slug}/lessons/${lesson.id}`}
              className="flex items-center gap-4 px-6 py-4 transition-colors hover:bg-gray-50 dark:hover:bg-gray-800/50"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-100 text-sm font-bold text-blue-600 dark:bg-blue-900/30 dark:text-blue-400">
                {idx + 1}
              </div>
              <div className="flex-1">
                <h3 className="font-medium">
                  {getLocalized(lesson.title, lesson.titleAr, lesson.titleDe)}
                </h3>
                <p className="text-xs text-gray-500">
                  {lesson.duration} {t("courses.minutes")}
                </p>
              </div>
              <PlayCircle className="h-5 w-5 text-gray-400" />
            </Link>
          ))}
        </div>
      </Card>
    </div>
  );
}
