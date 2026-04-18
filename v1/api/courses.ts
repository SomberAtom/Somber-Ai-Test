import { NextResponse } from "next/server";
import { courses } from "@/data/courses";

export async function getCoursesResponse() {
  return NextResponse.json({
    success: true,
    count: courses.length,
    courses
  });
}
