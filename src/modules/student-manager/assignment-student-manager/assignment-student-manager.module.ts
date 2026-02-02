import { Module } from "@nestjs/common";

import { AssigmentModule } from "../../tenanted/assigment/assigment.module";
import { StudentModule } from "../../tenanted/student/student.module";
import { StudentAssignmentManagerService } from "./assignment-student-manager.service";

import { StudentClassesManagerModule } from "../classes-student-manager/classes-student-manager.module";
import { UserModule } from "../../tenanted/user/user.module";
import { StudentProgressManagerModule } from "../../managers/student-progress-manager/student-progress-manager.module";

@Module({
  imports: [
    UserModule,
    AssigmentModule,
    StudentModule,
    StudentClassesManagerModule,
    StudentModule,
    StudentProgressManagerModule,
  ],
  providers: [StudentAssignmentManagerService],
  exports: [StudentAssignmentManagerService],
})
export class StudentAssignmentsManagerModule {}
