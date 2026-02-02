import { Injectable } from "@nestjs/common";

import { CourseProgressService } from "../../tenanted/course-progress/course-progress.service";
import { StudentManagerService } from "../student-manager/student-manager.service";
import { ChompleteChalangeDTO } from "../../apis/student-api/student-progress-api/dtos/complete-chalange.dto";
import { LessonContentManagerService } from "../lesson-content-manager/lesson-content-manager.service";

@Injectable()
export class StudentProgressManagerService {
  constructor(
    private courseProgressService: CourseProgressService,
    private studentManagerService: StudentManagerService,
    private lessonContentManagerService: LessonContentManagerService
  ) {}

  async completeChalange(student_id: string, dto: ChompleteChalangeDTO): Promise<void> {
    const chalange = await this.lessonContentManagerService.getChalange(dto.lesson_content_id);
    const progress = await this.courseProgressService.findOne({
      where: { student: { id: student_id } },
      relations: { completed_chalanges: true },
    });

    if (!progress) {
      await this.courseProgressService.create({
        student: await this.studentManagerService.getStudent(student_id),
        completed_chalanges: [chalange],
      });
    } else {
      progress.completed_chalanges.push(chalange);
      await this.courseProgressService.repository.save(progress);
    }
  }
}
