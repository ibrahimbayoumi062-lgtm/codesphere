import "next-auth";

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      name?: string | null;
      email?: string | null;
      image?: string | null;
      role: string;
    };
  }
}

export interface CourseWithLessons {
  id: string;
  title: string;
  titleAr: string;
  titleDe: string;
  slug: string;
  description: string;
  descriptionAr: string;
  descriptionDe: string;
  image: string | null;
  category: string;
  difficulty: string;
  duration: number;
  published: boolean;
  order: number;
  lessons: LessonBasic[];
  _count?: { enrollments: number };
}

export interface LessonBasic {
  id: string;
  title: string;
  titleAr: string;
  titleDe: string;
  description: string;
  duration: number;
  order: number;
  videoUrl: string | null;
}

export interface LessonFull extends LessonBasic {
  content: string;
  contentAr: string;
  contentDe: string;
  descriptionAr: string;
  descriptionDe: string;
  xpReward: number;
  courseId: string;
  quizzes: QuizData[];
  tasks: TaskData[];
}

export interface QuizData {
  id: string;
  question: string;
  questionAr: string;
  questionDe: string;
  options: string;
  answer: number;
  xpReward: number;
}

export interface TaskData {
  id: string;
  title: string;
  titleAr: string;
  titleDe: string;
  description: string;
  descriptionAr: string;
  descriptionDe: string;
  starterCode: string;
  solution: string;
  language: string;
  xpReward: number;
}

export interface UserProfile {
  id: string;
  name: string | null;
  email: string;
  image: string | null;
  xp: number;
  level: number;
  streak: number;
  role: string;
  locale: string;
  createdAt: string;
  badges: { badge: { name: string; icon: string; description: string } }[];
  _count: {
    enrollments: number;
    certificates: number;
    posts: number;
  };
}

export type Locale = "en" | "ar" | "de";
