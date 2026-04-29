"use client";

import { useState, useEffect, use } from "react";
import Link from "next/link";
import { useLocale } from "@/hooks/use-locale";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle,
  Download,
  PlayCircle,
} from "lucide-react";

interface LessonData {
  id: string;
  title: string;
  titleAr: string;
  titleDe: string;
  description: string;
  content: string;
  contentAr: string;
  contentDe: string;
  duration: number;
  videoUrl: string | null;
  xpReward: number;
  courseId: string;
  order: number;
  quizzes: {
    id: string;
    question: string;
    questionAr: string;
    questionDe: string;
    options: string;
    answer: number;
    xpReward: number;
  }[];
  tasks: {
    id: string;
    title: string;
    description: string;
    starterCode: string;
    solution: string;
    language: string;
    xpReward: number;
  }[];
}

export default function LessonPage({
  params,
}: {
  params: Promise<{ courseId: string; lessonId: string }>;
}) {
  const { courseId, lessonId } = use(params);
  const { t, getLocalized } = useLocale();
  const [lesson, setLesson] = useState<LessonData | null>(null);
  const [loading, setLoading] = useState(true);
  const [completed, setCompleted] = useState(false);
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [quizResults, setQuizResults] = useState<Record<string, boolean | null>>({});
  const [taskCode, setTaskCode] = useState<Record<string, string>>({});

  useEffect(() => {
    fetch(`/api/lessons/${lessonId}`)
      .then((r) => r.json())
      .then((data) => {
        setLesson(data.lesson || null);
        if (data.lesson?.tasks) {
          const codes: Record<string, string> = {};
          data.lesson.tasks.forEach((task: { id: string; starterCode: string }) => {
            codes[task.id] = task.starterCode;
          });
          setTaskCode(codes);
        }
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [lessonId]);

  const handleQuizSubmit = (quizId: string, correctAnswer: number) => {
    const userAnswer = quizAnswers[quizId];
    if (userAnswer === undefined) return;
    setQuizResults((prev) => ({ ...prev, [quizId]: userAnswer === correctAnswer }));
  };

  const handleMarkComplete = () => {
    setCompleted(true);
  };

  const renderMarkdown = (content: string) => {
    const lines = content.split("\n");
    const elements: React.ReactNode[] = [];
    let inCodeBlock = false;
    let codeContent = "";
    let _codeLanguage = "";

    lines.forEach((line, idx) => {
      if (line.startsWith("```")) {
        if (inCodeBlock) {
          elements.push(
            <pre key={`code-${idx}`} className="my-4 overflow-x-auto rounded-lg bg-gray-900 p-4">
              <code className="text-sm text-gray-100">{codeContent.trim()}</code>
            </pre>
          );
          codeContent = "";
          inCodeBlock = false;
        } else {
          inCodeBlock = true;
          _codeLanguage = line.replace("```", "").trim();
        }
        return;
      }

      if (inCodeBlock) {
        codeContent += line + "\n";
        return;
      }

      if (line.startsWith("# ")) {
        elements.push(<h1 key={idx} className="mb-4 mt-6 text-2xl font-bold">{line.slice(2)}</h1>);
      } else if (line.startsWith("## ")) {
        elements.push(<h2 key={idx} className="mb-3 mt-5 text-xl font-bold">{line.slice(3)}</h2>);
      } else if (line.startsWith("### ")) {
        elements.push(<h3 key={idx} className="mb-2 mt-4 text-lg font-bold">{line.slice(4)}</h3>);
      } else if (line.startsWith("- ")) {
        elements.push(
          <li key={idx} className="ml-6 list-disc text-gray-700 dark:text-gray-300">
            {line.slice(2).split("**").map((part, i) =>
              i % 2 === 1 ? <strong key={i}>{part}</strong> : part
            )}
          </li>
        );
      } else if (line.trim()) {
        elements.push(
          <p key={idx} className="mb-3 text-gray-700 leading-relaxed dark:text-gray-300">
            {line.split("`").map((part, i) =>
              i % 2 === 1 ? (
                <code key={i} className="rounded bg-gray-100 px-1.5 py-0.5 text-sm text-pink-600 dark:bg-gray-800 dark:text-pink-400">
                  {part}
                </code>
              ) : (
                part
              )
            )}
          </p>
        );
      }
    });

    return elements;
  };

  if (loading) {
    return <div className="animate-pulse h-96 rounded-xl bg-gray-200 dark:bg-gray-800" />;
  }

  if (!lesson) {
    return (
      <div className="py-12 text-center">
        <h2 className="text-xl font-bold">Lesson not found</h2>
        <Link href={`/courses/${courseId}`} className="mt-4 inline-block text-blue-600">Back to course</Link>
      </div>
    );
  }

  const content = getLocalized(lesson.content, lesson.contentAr, lesson.contentDe);

  return (
    <div className="animate-fade-in mx-auto max-w-4xl space-y-6">
      <Link
        href={`/courses/${courseId}`}
        className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-gray-700"
      >
        <ArrowLeft className="h-4 w-4" />
        {t("common.back")}
      </Link>

      {/* Lesson Header */}
      <div>
        <h1 className="text-2xl font-bold">
          {getLocalized(lesson.title, lesson.titleAr, lesson.titleDe)}
        </h1>
        <div className="mt-2 flex items-center gap-4 text-sm text-gray-500">
          <span>{lesson.duration} {t("courses.minutes")}</span>
          <span>+{lesson.xpReward} XP</span>
        </div>
      </div>

      {/* Video */}
      {lesson.videoUrl && (
        <Card>
          <CardContent>
            <div className="aspect-video rounded-lg bg-gray-900 flex items-center justify-center">
              <PlayCircle className="h-16 w-16 text-gray-500" />
            </div>
            <Button variant="outline" size="sm" className="mt-4 gap-2">
              <Download className="h-4 w-4" />
              {t("lesson.downloadVideo")}
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Content */}
      <Card>
        <CardContent className="prose max-w-none dark:prose-invert">
          {renderMarkdown(content)}
        </CardContent>
      </Card>

      {/* Quizzes */}
      {lesson.quizzes.length > 0 && (
        <Card>
          <CardHeader>
            <h2 className="text-lg font-bold">{t("lesson.quiz")}</h2>
          </CardHeader>
          <CardContent className="space-y-6">
            {lesson.quizzes.map((quiz) => {
              const options = JSON.parse(quiz.options) as string[];
              const result = quizResults[quiz.id];

              return (
                <div key={quiz.id} className="space-y-3">
                  <p className="font-medium">
                    {getLocalized(quiz.question, quiz.questionAr, quiz.questionDe)}
                  </p>
                  <div className="space-y-2">
                    {options.map((opt, idx) => (
                      <button
                        key={idx}
                        onClick={() => setQuizAnswers((prev) => ({ ...prev, [quiz.id]: idx }))}
                        className={`w-full rounded-lg border p-3 text-left text-sm transition-colors ${
                          quizAnswers[quiz.id] === idx
                            ? "border-blue-500 bg-blue-50 dark:bg-blue-950"
                            : "border-gray-200 hover:bg-gray-50 dark:border-gray-700 dark:hover:bg-gray-800"
                        } ${
                          result !== null && result !== undefined
                            ? idx === quiz.answer
                              ? "border-green-500 bg-green-50 dark:bg-green-950"
                              : quizAnswers[quiz.id] === idx
                                ? "border-red-500 bg-red-50 dark:bg-red-950"
                                : ""
                            : ""
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                  {result === null || result === undefined ? (
                    <Button size="sm" onClick={() => handleQuizSubmit(quiz.id, quiz.answer)}>
                      {t("lesson.submit")}
                    </Button>
                  ) : (
                    <p className={`text-sm font-medium ${result ? "text-green-600" : "text-red-600"}`}>
                      {result ? t("lesson.correct") : t("lesson.incorrect")}
                    </p>
                  )}
                </div>
              );
            })}
          </CardContent>
        </Card>
      )}

      {/* Tasks */}
      {lesson.tasks.length > 0 && (
        <Card>
          <CardHeader>
            <h2 className="text-lg font-bold">{t("lesson.task")}</h2>
          </CardHeader>
          <CardContent className="space-y-4">
            {lesson.tasks.map((task) => (
              <div key={task.id} className="space-y-3">
                <h3 className="font-medium">{task.title}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">{task.description}</p>
                <textarea
                  value={taskCode[task.id] || ""}
                  onChange={(e) => setTaskCode((prev) => ({ ...prev, [task.id]: e.target.value }))}
                  className="w-full rounded-lg border border-gray-200 bg-gray-900 p-4 font-mono text-sm text-gray-100 dark:border-gray-700"
                  rows={6}
                />
                <div className="flex gap-2">
                  <Button size="sm">{t("lesson.runCode")}</Button>
                  <Button size="sm" variant="secondary" onClick={() => setTaskCode((prev) => ({ ...prev, [task.id]: task.starterCode }))}>
                    {t("lesson.resetCode")}
                  </Button>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      {/* Mark Complete */}
      <div className="flex items-center justify-between rounded-xl border border-gray-200 bg-white p-6 dark:border-gray-800 dark:bg-gray-900">
        <div>
          {completed ? (
            <Badge variant="success" className="gap-1">
              <CheckCircle className="h-3.5 w-3.5" />
              {t("lesson.completed")}
            </Badge>
          ) : (
            <Button onClick={handleMarkComplete} className="gap-2">
              <CheckCircle className="h-4 w-4" />
              {t("lesson.markComplete")}
            </Button>
          )}
        </div>
        <Button variant="outline" className="gap-2">
          {t("lesson.nextLesson")}
          <ArrowRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
