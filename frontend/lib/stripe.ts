import { loadStripe, Stripe } from "@stripe/stripe-js";

let stripePromise: Promise<Stripe | null>;

export function getStripe(): Promise<Stripe | null> {
  if (!stripePromise) {
    stripePromise = loadStripe(
      process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!
    );
  }
  return stripePromise;
}

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export async function createCheckoutSession(priceId: string): Promise<string> {
  const response = await fetch(`${API_URL}/billing/checkout`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ priceId }),
  });

  const { sessionId } = await response.json();
  return sessionId;
}

export async function createBillingPortalSession(): Promise<string> {
  const response = await fetch(`${API_URL}/billing/portal`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
  });

  const { url } = await response.json();
  return url;
}
