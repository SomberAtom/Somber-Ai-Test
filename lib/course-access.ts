import { prisma } from "@/lib/prisma";

export async function grantCourseAccess(email: string, courseSlug: string, source = "stripe") {
  await prisma.courseAccess.upsert({
    where: {
      email_courseSlug: {
        email,
        courseSlug
      }
    },
    update: {
      source
    },
    create: {
      email,
      courseSlug,
      source
    }
  });

  await prisma.enrollment.upsert({
    where: {
      email_courseSlug: {
        email,
        courseSlug
      }
    },
    update: {
      status: "active",
      paymentTier: source === "free" ? "free" : "paid"
    },
    create: {
      email,
      courseSlug,
      name: email.split("@")[0],
      status: "active",
      paymentTier: source === "free" ? "free" : "paid"
    }
  });
}
