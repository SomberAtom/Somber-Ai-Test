import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";
import { grantCourseAccess } from "@/lib/course-access";

const stripeSecretKey = process.env.STRIPE_SECRET_KEY;
const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

const stripe = stripeSecretKey
  ? new Stripe(stripeSecretKey, {
      apiVersion: "2025-03-31.preview"
    })
  : null;

export async function postStripeWebhookResponse(request: NextRequest) {
  if (!stripe || !webhookSecret) {
    return NextResponse.json(
      {
        success: false,
        message: "Stripe environment variables are not configured."
      },
      { status: 500 }
    );
  }

  const signature = request.headers.get("stripe-signature");

  if (!signature) {
    return NextResponse.json(
      {
        success: false,
        message: "Missing Stripe signature."
      },
      { status: 400 }
    );
  }

  try {
    const rawBody = await request.text();
    const event = stripe.webhooks.constructEvent(rawBody, signature, webhookSecret);

    if (event.type === "checkout.session.completed") {
      const session = event.data.object as Stripe.Checkout.Session;
      const email = session.customer_details?.email ?? session.metadata?.email;
      const courseSlug = session.metadata?.courseSlug;

      if (email && courseSlug) {
        await grantCourseAccess(email, courseSlug, "stripe-checkout");
      }
    }

    if (event.type === "payment_intent.succeeded") {
      const paymentIntent = event.data.object as Stripe.PaymentIntent;
      const email = paymentIntent.metadata.email;
      const courseSlug = paymentIntent.metadata.courseSlug;

      if (email && courseSlug) {
        await grantCourseAccess(email, courseSlug, "stripe-payment-intent");
      }
    }

    return NextResponse.json({ received: true });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message: error instanceof Error ? error.message : "Webhook processing failed."
      },
      { status: 400 }
    );
  }
}
