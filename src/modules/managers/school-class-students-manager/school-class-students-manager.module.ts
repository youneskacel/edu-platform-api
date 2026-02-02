import { Module } from "@nestjs/common";

import { ClassModule } from "../../tenanted/class/class.module";
import { SchoolStudentsManagerModule } from "../school-students-manager/school-students-manager.module";
import { SchoolClassStudentsManagerService } from "./school-class-students-manager.service";
import { GoogleClassesModule } from "../../../providers/google-classes/google-classes.module";
import { StudentModule } from "../../tenanted/student/student.module";
import { ClassStudentPendingModule } from "../../tenanted/class-student-pending/class-student-pending.module";

@Module({
  imports: [ClassModule, SchoolStudentsManagerModule, GoogleClassesModule, StudentModule, ClassStudentPendingModule],
  providers: [SchoolClassStudentsManagerService],
  exports: [SchoolClassStudentsManagerService],
})
export class SchoolClassStudentsManagerModule {}
