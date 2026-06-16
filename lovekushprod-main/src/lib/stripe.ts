import Stripe from "stripe";

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2024-06-20",
});

export const PLANS = {
  starter: {
    name: "Starter",
    priceId: process.env.STRIPE_STARTER_PRICE_ID!,
    price: 799,
    description: "Perfect for one-off projects",
    features: [
      "Up to 3 min edit",
      "Basic color correction",
      "2 revision rounds",
      "5-day delivery",
      "1080p export",
    ],
  },
  pro: {
    name: "Pro",
    priceId: process.env.STRIPE_PRO_PRICE_ID!,
    price: 2499,
    description: "For serious brands & creators",
    features: [
      "Up to 10 min edit",
      "Cinema color grade",
      "Motion graphics",
      "Unlimited revisions",
      "3-day delivery",
      "4K export",
      "Sound design",
    ],
    featured: true,
  },
  enterprise: {
    name: "Enterprise",
    priceId: process.env.STRIPE_ENTERPRISE_PRICE_ID!,
    price: null,
    description: "Monthly retainer for agencies",
    features: [
      "Unlimited projects",
      "Dedicated editor",
      "Same-day turnaround",
      "Strategy & consulting",
      "Custom deliverables",
      "Priority support",
    ],
  },
};

export async function createCheckoutSession(
  priceId: string,
  userId: string,
  userEmail: string
) {
  const session = await stripe.checkout.sessions.create({
    mode: "subscription",
    payment_method_types: ["card"],
    customer_email: userEmail,
    line_items: [{ price: priceId, quantity: 1 }],
    metadata: { userId },
    success_url: `${process.env.NEXT_PUBLIC_APP_URL}/dashboard?success=true`,
    cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/pricing?canceled=true`,
  });
  return session;
}

export async function createPortalSession(customerId: string) {
  const session = await stripe.billingPortal.sessions.create({
    customer: customerId,
    return_url: `${process.env.NEXT_PUBLIC_APP_URL}/dashboard/billing`,
  });
  return session;
}
