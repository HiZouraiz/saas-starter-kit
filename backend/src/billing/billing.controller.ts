import {
  Controller,
  Post,
  Get,
  Body,
  UseGuards,
  Req,
} from "@nestjs/common";
import { ApiTags, ApiBearerAuth, ApiOperation } from "@nestjs/swagger";
import { BillingService } from "./billing.service";
import { JwtGuard } from "../auth/jwt.guard";

class CreateCheckoutDto {
  priceId!: string;
}

@ApiTags("Billing")
@ApiBearerAuth()
@UseGuards(JwtGuard)
@Controller("billing")
export class BillingController {
  constructor(private readonly billingService: BillingService) {}

  @Post("checkout")
  @ApiOperation({ summary: "Create Stripe checkout session" })
  async createCheckout(@Req() req: any, @Body() dto: CreateCheckoutDto) {
    return this.billingService.createCheckoutSession(
      req.user.sub,
      req.user.email,
      dto.priceId
    );
  }

  @Post("portal")
  @ApiOperation({ summary: "Create Stripe billing portal session" })
  async createPortal(@Req() req: any) {
    return this.billingService.createPortalSession(req.user.sub);
  }

  @Get("subscription")
  @ApiOperation({ summary: "Get current subscription details" })
  async getSubscription(@Req() req: any) {
    return this.billingService.getSubscription(req.user.sub);
  }
}
