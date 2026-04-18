import { NextRequest } from "next/server";
import { postEnrollmentResponse } from "@/v1/api/enroll";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  return postEnrollmentResponse(request);
}
