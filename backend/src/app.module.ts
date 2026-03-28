import { Module } from "@nestjs/common";
import { AuthModule } from "./auth/auth.module";
import { UsersModule } from "./users/users.module";
import { BillingModule } from "./billing/billing.module";

@Module({
  imports: [AuthModule, UsersModule, BillingModule],
})
export class AppModule {}
