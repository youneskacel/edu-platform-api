import { Module } from "@nestjs/common";

import { AssigmentModule } from "../../tenanted/assigment/assigment.module";
import { ClassModule } from "../../tenanted/class/class.module";
import { CodeAssignmentModule } from "../../tenanted/code-assignment/code-assignment.module";
import { LessonModule } from "../../tenanted/lesson/lesson.module";
import { AssignmentDetailsManagerService } from "./assignment-details-manager.service";
import { StudentModule } from "../../tenanted/student/student.module";
import { CourseModule } from "../../tenanted/course/course.module";
import { SkillModule } from "../../tenanted/skills/skill.module";

@Module({
  imports: [AssigmentModule, LessonModule, CodeAssignmentModule, ClassModule, StudentModule, CourseModule, SkillModule],
  providers: [AssignmentDetailsManagerService],
  exports: [AssignmentDetailsManagerService],
})
export class AssignmentDetailsManagerModule {}
