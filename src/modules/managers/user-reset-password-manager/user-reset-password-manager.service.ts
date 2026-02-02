import { Injectable, NotFoundException } from "@nestjs/common";

import { ConfigurationService } from "../../configurations/configuration.service";
import { User } from "../../tenanted/user/user.entity";
import { UserResetPassword } from "../../tenanted/user-reset-password/user-reset-password.entity";
import { UserResetPasswordService } from "../../tenanted/user-reset-password/user-reset-password.service";

@Injectable()
export class UserResetPasswordManagerService {
  constructor(
    private userResetPasswordService: UserResetPasswordService,
    private configService: ConfigurationService
  ) {}

  getInvitationExpiredDate(): string {
    return new Date(Date.now() + +this.configService.get("RESET_PASSWORD_TTL") * 1000).toISOString();
  }

  async createResetPassword(user: User): Promise<UserResetPassword> {
    const expiresAt = this.getInvitationExpiredDate();
    return this.userResetPasswordService.create({
      user,
      userId: user.id,
      expiresAt,
    });
  }

  async getResetPassord(id: string): Promise<UserResetPassword> {
    const resetPassword = await this.userResetPasswordService.findOne({
      where: { id },
      relations: { user: true },
    });
    if (!resetPassword || resetPassword?.isUsed || new Date(resetPassword.expiresAt) < new Date())
      throw new NotFoundException("reset id invalid");
    await this.userResetPasswordService.update(id, { isUsed: true });
    return resetPassword;
  }
}
