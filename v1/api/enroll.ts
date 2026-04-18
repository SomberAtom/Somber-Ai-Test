import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";

const enrollmentSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  courseSlug: z.string().min(2),
  paymentTier: z.enum(["free", "pro", "enterprise"]).default("free")
});

export async function postEnrollmentResponse(request: NextRequest) {
  try {
    const payload = enrollmentSchema.parse(await request.json());

    const enrollment = await prisma.enrollment.upsert({
      where: {
        email_courseSlug: {
          email: payload.email,
          courseSlug: payload.courseSlug
        }
      },
      update: {
        name: payload.name,
        paymentTier: payload.paymentTier,
        status: payload.paymentTier === "free" ? "active" : "pending-payment"
      },
      create: {
        name: payload.name,
        email: payload.email,
        courseSlug: payload.courseSlug,
        paymentTier: payload.paymentTier,
        status: payload.paymentTier === "free" ? "active" : "pending-payment"
      }
    });

    return NextResponse.json(
      {
        success: true,
        message:
          payload.paymentTier === "free"
            ? "Enrollment activated."
            : "Enrollment captured. Access will unlock after successful payment.",
        enrollment
      },
      { status: 201 }
    );
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        {
          success: false,
          errors: error.flatten()
        },
        { status: 400 }
      );
    }

    return NextResponse.json(
      {
        success: false,
        message: "Unable to process enrollment."
      },
      { status: 500 }
    );
  }
}
