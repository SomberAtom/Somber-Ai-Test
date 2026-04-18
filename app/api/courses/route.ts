import { getCoursesResponse } from "@/v1/api/courses";

export const runtime = "nodejs";

export async function GET() {
  return getCoursesResponse();
}
