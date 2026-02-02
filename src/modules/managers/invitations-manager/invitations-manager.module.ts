import { Module } from "@nestjs/common";

import { ConfigurationModule } from "../../configurations/configuration.module";
import { InvitationModule } from "../../tenanted/invitation/invitation.module";
import { InvitationsManagerService } from "./invitations-manager.service";

@Module({
  imports: [InvitationModule, ConfigurationModule],
  providers: [InvitationsManagerService],
  exports: [InvitationsManagerService],
})
export class InvitationsMangerModule {}
