import { PrismaClient } from "../src/generated/prisma/client";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import { seedCourses, seedBadges } from "../src/data/courses";
import bcrypt from "bcryptjs";

const adapter = new PrismaBetterSqlite3({ url: "file:./dev.db" });
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log("Seeding database...");

  // Create admin user
  const hashedPassword = await bcrypt.hash("admin123", 12);
  await prisma.user.upsert({
    where: { email: "admin@codesphere.com" },
    update: {},
    create: {
      email: "admin@codesphere.com",
      name: "Admin",
      password: hashedPassword,
      role: "admin",
      xp: 0,
      level: 1,
    },
  });

  // Create demo user
  const demoPassword = await bcrypt.hash("demo123", 12);
  await prisma.user.upsert({
    where: { email: "demo@codesphere.com" },
    update: {},
    create: {
      email: "demo@codesphere.com",
      name: "Demo User",
      password: demoPassword,
      role: "user",
      xp: 250,
      level: 3,
      streak: 5,
    },
  });

  // Seed badges
  for (const badge of seedBadges) {
    await prisma.badge.upsert({
      where: { name: badge.name },
      update: {},
      create: badge,
    });
  }

  // Seed courses and lessons
  for (const courseData of seedCourses) {
    const { lessons, ...courseInfo } = courseData;

    const course = await prisma.course.upsert({
      where: { slug: courseInfo.slug },
      update: {},
      create: courseInfo,
    });

    for (const lessonData of lessons) {
      const { quizzes, tasks, ...lessonInfo } = lessonData;

      const lesson = await prisma.lesson.create({
        data: {
          ...lessonInfo,
          courseId: course.id,
        },
      });

      for (const quiz of quizzes) {
        await prisma.quiz.create({
          data: {
            ...quiz,
            lessonId: lesson.id,
          },
        });
      }

      for (const task of tasks) {
        await prisma.task.create({
          data: {
            ...task,
            lessonId: lesson.id,
          },
        });
      }
    }
  }

  console.log("Seeding complete!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
