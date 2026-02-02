import { Module } from "@nestjs/common";

import { SendgridModule } from "../../../providers/sendgrid/sendgrid.module";
import { ConfigurationModule } from "../../configurations/configuration.module";
import { EmailsManagerService } from "./emails-manager.service";

@Module({
  imports: [SendgridModule, ConfigurationModule],
  providers: [EmailsManagerService],
})
export class EmailsManagerModule {}
