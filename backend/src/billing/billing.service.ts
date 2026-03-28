import { Injectable, NotFoundException } from "@nestjs/common";
import { PrismaClient } from "@prisma/client";
import Stripe from "stripe";

@Injectable()
export class BillingService {
  private prisma = new PrismaClient();
  private stripe: Stripe;

  constructor() {
    this.stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
      apiVersion: "2023-10-16",
    });
  }

  async createCheckoutSession(
    userId: string,
    email: string,
    priceId: string
  ) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
    });

    let customerId = user?.stripeCustomerId;

    if (!customerId) {
      const customer = await this.stripe.customers.create({ email });
      customerId = customer.id;

      await this.prisma.user.update({
        where: { id: userId },
        data: { stripeCustomerId: customerId },
      });
    }

    const session = await this.stripe.checkout.sessions.create({
      customer: customerId,
      mode: "subscription",
      payment_method_types: ["card"],
      line_items: [{ price: priceId, quantity: 1 }],
      success_url: `${process.env.FRONTEND_URL}/settings?tab=billing&success=true`,
      cancel_url: `${process.env.FRONTEND_URL}/settings?tab=billing&canceled=true`,
    });

    return { sessionId: session.id, url: session.url };
  }

  async createPortalSession(userId: string) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
    });

    if (!user?.stripeCustomerId) {
      throw new NotFoundException("No billing account found");
    }

    const session = await this.stripe.billingPortal.sessions.create({
      customer: user.stripeCustomerId,
      return_url: `${process.env.FRONTEND_URL}/settings?tab=billing`,
    });

    return { url: session.url };
  }

  async getSubscription(userId: string) {
    const subscription = await this.prisma.subscription.findUnique({
      where: { userId },
      include: { plan: true },
    });

    if (!subscription) {
      return { plan: "free", status: "active" };
    }

    return subscription;
  }

  async handleWebhookEvent(event: Stripe.Event) {
    switch (event.type) {
      case "checkout.session.completed": {
        const session = event.data.object as Stripe.Checkout.Session;
        await this.handleCheckoutCompleted(session);
        break;
      }
      case "customer.subscription.updated": {
        const subscription = event.data.object as Stripe.Subscription;
        await this.handleSubscriptionUpdated(subscription);
        break;
      }
      case "customer.subscription.deleted": {
        const subscription = event.data.object as Stripe.Subscription;
        await this.handleSubscriptionDeleted(subscription);
        break;
      }
    }
  }

  private async handleCheckoutCompleted(
    session: Stripe.Checkout.Session
  ) {
    const customerId = session.customer as string;
    const subscriptionId = session.subscription as string;

    const user = await this.prisma.user.findFirst({
      where: { stripeCustomerId: customerId },
    });

    if (!user) return;

    const stripeSubscription =
      await this.stripe.subscriptions.retrieve(subscriptionId);

    const priceId = stripeSubscription.items.data[0]?.price.id;

    const plan = await this.prisma.plan.findFirst({
      where: { stripePriceId: priceId },
    });

    if (!plan) return;

    await this.prisma.subscription.upsert({
      where: { userId: user.id },
      create: {
        userId: user.id,
        planId: plan.id,
        stripeSubscriptionId: subscriptionId,
        status: "active",
        currentPeriodEnd: new Date(
          stripeSubscription.current_period_end * 1000
        ),
      },
      update: {
        planId: plan.id,
        stripeSubscriptionId: subscriptionId,
        status: "active",
        currentPeriodEnd: new Date(
          stripeSubscription.current_period_end * 1000
        ),
      },
    });
  }

  private async handleSubscriptionUpdated(
    subscription: Stripe.Subscription
  ) {
    const existing = await this.prisma.subscription.findFirst({
      where: { stripeSubscriptionId: subscription.id },
    });

    if (!existing) return;

    await this.prisma.subscription.update({
      where: { id: existing.id },
      data: {
        status: subscription.status,
        currentPeriodEnd: new Date(
          subscription.current_period_end * 1000
        ),
      },
    });
  }

  private async handleSubscriptionDeleted(
    subscription: Stripe.Subscription
  ) {
    const existing = await this.prisma.subscription.findFirst({
      where: { stripeSubscriptionId: subscription.id },
    });

    if (!existing) return;

    await this.prisma.subscription.update({
      where: { id: existing.id },
      data: { status: "canceled" },
    });
  }
}
