import { ConflictException, Injectable } from "@nestjs/common";

import { ConfigurationService } from "../../configurations/configuration.service";
import { Invitation } from "../../tenanted/invitation/invitation.entity";
import { InvitationService } from "../../tenanted/invitation/invitations.service";
import { User } from "../../tenanted/user/user.entity";

@Injectable()
export class InvitationsManagerService {
  constructor(private invitationService: InvitationService, private configService: ConfigurationService) {}

  getInvitationExpiredDate(): string {
    return new Date(Date.now() + +this.configService.get("INVITE_USER_TTL") * 1000).toISOString();
  }

  async createInvitation(user: User): Promise<Invitation> {
    const expiresAt = this.getInvitationExpiredDate();
    return this.invitationService.create({
      user,
      userId: user.id,
      expiresAt,
    });
  }

  async getInvitation(id: string): Promise<Invitation> {
    const invite = await this.invitationService.findOne({
      where: { id },
      relations: { user: true },
    });
    if (!invite || invite.isUsed || new Date(invite.expiresAt) < new Date())
      throw new ConflictException("invite link is invalid");
    return invite;
  }
}
