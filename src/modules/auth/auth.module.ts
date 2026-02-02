import { Module } from "@nestjs/common";
import { JwtModule } from "@nestjs/jwt";
import { PassportModule } from "@nestjs/passport";

import { StudentModule } from "../tenanted/student/student.module";
import { StudentInvitationModule } from "../tenanted/student-invitation/student-invitation.module";
import { UserModule } from "../tenanted/user/user.module";
import { AuthService } from "./auth.service";
import { AuthPasswordsService } from "./auth-password.service";
import { JwtStrategy } from "./strategies/jwt.strategy";

@Module({
  imports: [
    UserModule,
    StudentModule,
    StudentInvitationModule,
    JwtModule.register({
      secret: "some_secret",
      signOptions: {
        expiresIn: "12d",
      },
    }),
    PassportModule.register({ defaultStrategy: "jwt" }),
  ],
  providers: [AuthService, JwtStrategy, AuthPasswordsService],
  exports: [AuthService, AuthPasswordsService],
})
export class AuthModule {}
