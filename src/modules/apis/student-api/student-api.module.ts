import { Module } from "@nestjs/common";

import { StudentAssignmentsApiModule } from "./student-assignments-api/students-assignments-api.modules";
import { StudentClassmateApiModule } from "./student-classmate-api/student-classmate-api.modules";
import { StudentCoursesApiModule } from "./student-courses-api/students-courses-api.modules";
import { StudentGoalApiModule } from "./student-goal-api/student-goal-api.modules";
import { StudentLessonsApiModule } from "./student-lessons-api/students-lessons-api.modules";
import { StudentModulesApiModule } from "./student-modules-api/student-modules-api.modules";
import { StudentProjectApiModule } from "./student-project-api/student-project-api.modules";
import { StudentPublicApiModule } from "./student-public-api/student-public-api.modules";
import { StudentSocialApiModule } from "./student-social-api/student-social-api.module";
import { StudentStreamsApiModule } from "./student-streams-api/student-streams-api.modules";
import { StudentClassesApiModule } from "./students-classes-api/students-classes-api.modules";
import { StudentProgressApiModule } from "./student-progress-api/student-progress-api.modules";

@Module({
  imports: [
    StudentClassesApiModule,
    StudentCoursesApiModule,
    StudentAssignmentsApiModule,
    StudentLessonsApiModule,
    StudentModulesApiModule,
    StudentClassmateApiModule,
    StudentPublicApiModule,
    StudentProjectApiModule,
    StudentStreamsApiModule,
    StudentSocialApiModule,
    StudentGoalApiModule,
    StudentProgressApiModule,
  ],
})
export class StudentApiModule {}
