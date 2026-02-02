import { Injectable, NotFoundException } from "@nestjs/common";

import { ConfigurationService } from "../../configurations/configuration.service";
import { Student } from "../../tenanted/student/student.entity";
import { StudentResetPassword } from "../../tenanted/student-reset-password/student-reset-password.entity";
import { StudentResetPasswordService } from "../../tenanted/student-reset-password/student-reset-password.service";

@Injectable()
export class StudentResetPasswordManagerService {
  constructor(
    private studentResetPasswordService: StudentResetPasswordService,
    private configService: ConfigurationService
  ) {}

  getInvitationExpiredDate(): string {
    return new Date(Date.now() + +this.configService.get("RESET_PASSWORD_TTL") * 1000).toISOString();
  }

  async createResetPassword(student: Student): Promise<StudentResetPassword> {
    const expiresAt = this.getInvitationExpiredDate();
    return this.studentResetPasswordService.create({
      studentId: student.id,
      student,
      expiresAt,
    });
  }

  async getResetPassord(id: string): Promise<StudentResetPassword> {
    const resetPassword = await this.studentResetPasswordService.findOne({
      where: { id },
      relations: { student: true },
    });
    if (!resetPassword || resetPassword?.isUsed || new Date(resetPassword.expiresAt) < new Date())
      throw new NotFoundException("reset id invalid");
    await this.studentResetPasswordService.update(id, { isUsed: true });
    return resetPassword;
  }
}
