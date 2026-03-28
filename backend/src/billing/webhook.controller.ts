import { Controller, Post, Req, Headers, RawBodyRequest } from "@nestjs/common";
import { ApiTags, ApiOperation, ApiExcludeEndpoint } from "@nestjs/swagger";
import { BillingService } from "./billing.service";
import Stripe from "stripe";
import { Request } from "express";

@ApiTags("Billing")
@Controller("billing")
export class WebhookController {
  private stripe: Stripe;

  constructor(private readonly billingService: BillingService) {
    this.stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
      apiVersion: "2023-10-16",
    });
  }

  @Post("webhook")
  @ApiOperation({ summary: "Handle Stripe webhook events" })
  async handleWebhook(
    @Req() req: RawBodyRequest<Request>,
    @Headers("stripe-signature") signature: string
  ) {
    const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET!;

    let event: Stripe.Event;

    try {
      event = this.stripe.webhooks.constructEvent(
        req.rawBody!,
        signature,
        webhookSecret
      );
    } catch (err: any) {
      return { error: `Webhook signature verification failed: ${err.message}` };
    }

    await this.billingService.handleWebhookEvent(event);

    return { received: true };
  }
}
