import { Module } from "@nestjs/common";

import { AuthModule } from "../../auth/auth.module";
import { ConfigurationModule } from "../../configurations/configuration.module";
import { SchoolModule } from "../../tenanted/school/school.module";
import { StudentModule } from "../../tenanted/student/student.module";
import { StudentInvitationModule } from "../../tenanted/student-invitation/student-invitation.module";
import { StudentManagerModule } from "../student-manager/student-manager.module";
import { SchoolStudentsManagerService } from "./school-students-manager.service";
import { UserModule } from "../../tenanted/user/user.module";
import { UsersManagerModule } from "../users-manager/users-manager.module";
import { InvitationsMangerModule } from "../invitations-manager/invitations-manager.module";
import { ClassModule } from "../../tenanted/class/class.module";

@Module({
  imports: [
    SchoolModule,
    StudentModule,
    ClassModule,
    StudentManagerModule,
    AuthModule,
    UserModule,
    StudentInvitationModule,
    UsersManagerModule,
    ConfigurationModule,
    InvitationsMangerModule,
  ],
  providers: [SchoolStudentsManagerService],
  exports: [SchoolStudentsManagerService],
})
export class SchoolStudentsManagerModule {}
