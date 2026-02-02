import { Module } from "@nestjs/common";
// Config
import { ConfigModule } from "@nestjs/config";

import sendgridConfig from "./config/sendgrid.config";
// Services
import { SendgridService } from "./services/sendgrid.service";

@Module({
  imports: [ConfigModule.forRoot({ load: [sendgridConfig] })],
  controllers: [],
  providers: [SendgridService],
  exports: [SendgridService],
})
export class SendgridModule {}
