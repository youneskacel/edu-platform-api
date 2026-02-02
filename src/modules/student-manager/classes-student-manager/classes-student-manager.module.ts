import { Module } from "@nestjs/common";

import { ClassModule } from "../../tenanted/class/class.module";
import { CourseModule } from "../../tenanted/course/course.module";
import { StudentModule } from "../../tenanted/student/student.module";
import { StudentClassesManagerService } from "./classes-student-manager.service";
import { ClassStudentPendingModule } from "../../tenanted/class-student-pending/class-student-pending.module";

@Module({
  imports: [ClassModule, StudentModule, CourseModule, ClassStudentPendingModule],
  providers: [StudentClassesManagerService],
  exports: [StudentClassesManagerService],
})
export class StudentClassesManagerModule {}
