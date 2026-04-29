import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const courses = await prisma.course.findMany({
      where: { published: true },
      include: {
        _count: {
          select: { lessons: true, enrollments: true },
        },
      },
      orderBy: { order: "asc" },
    });

    return NextResponse.json({ courses });
  } catch (error) {
    console.error("Courses error:", error);
    return NextResponse.json({ courses: [] });
  }
}
