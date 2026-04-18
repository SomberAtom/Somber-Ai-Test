import { NextRequest } from "next/server";
import { postStripeWebhookResponse } from "@/v1/api/stripe-webhook";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  return postStripeWebhookResponse(request);
}
