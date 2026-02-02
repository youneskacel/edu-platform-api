import { Inject, Injectable } from "@nestjs/common";
import { DataSource, ILike } from "typeorm";

import { CONNECTION } from "../../../tenancy/tenancy.symbols";
import { MyAssignmentsSearchOptions } from "../../apis/student-api/student-assignments-api/dtos/my-assignment-search-options.dto";
import { BaseService } from "../../utils/base/base.service";
import { Order } from "../../utils/constants/order.enum";
import { PageDto } from "../../utils/dtos/page.dto";
import { PageMetaDto } from "../../utils/dtos/page-meta.dto";
import { Assigment } from "./assigment.entity";
import { CourseProgress } from "../course-progress/course-progress.entity";
import { Course } from "../course/course.entity";

@Injectable()
export class AssigmentService extends BaseService<Assigment> {
  constructor(@Inject(CONNECTION) connection: DataSource) {
    super(Assigment, connection.getRepository(Assigment));
  }

  async checkStudentAccess(student_id: string, assignment_id: string): Promise<boolean> {
    const queryBuilder = this.getRepository()
      .createQueryBuilder("a")
      .innerJoin("a.assignee_classes", "classes")
      .innerJoin("classes.students", "students")
      .andWhere("a.id = :assignment_id", { assignment_id })
      .andWhere("students.id = :student_id", { student_id });

    return Boolean(await queryBuilder.getOne());
  }

  async getByClass(student_id: string, pageOptionsDto: MyAssignmentsSearchOptions): Promise<PageDto<Assigment>> {
    console.log(student_id, "STUDENT ID");
    const queryBuilder = this.getRepository()
      .createQueryBuilder("assignment")
      .innerJoin("assignment.assignee_classes", "classes")
      .leftJoin("assignment.course", "course")
      .where("classes.id = :class_id", { class_id: pageOptionsDto.class_id })
      .orderBy("assignment.createdAt", Order.ASC)
      .leftJoinAndSelect(
        (database) =>
          database
            .select("COUNT(contents.id) as chalanges, course.id as course_id")
            .from(Course, "course")
            .leftJoin("course.units", "units")
            .leftJoin("units.lessons", "lessons")
            .leftJoin("lessons.contents", "contents")
            .leftJoin("contents.validations", "validations")
            .having("COUNT(validations.id) > 0")
            .groupBy("contents.id, course.id"),
        "course_chalanges",
        "course.id = course_chalanges.course_id"
      )
      .leftJoinAndSelect(
        (database) =>
          database
            .select("COUNT(completed_chalanges.id) as completed_chalanges, courses.id as course_id")
            .from(CourseProgress, "course-progress")
            .leftJoin("course-progress.student", "student")
            .where("student.id = :student_progress_id", { student_progress_id: student_id })
            .leftJoin("course-progress.completed_chalanges", "completed_chalanges")
            .leftJoin("completed_chalanges.lesson", "lesson")
            .leftJoin("lesson.units", "units")
            .leftJoin("units.courses", "courses")
            .groupBy("completed_chalanges.id, courses.id"),
        "student_progress_chalanges",
        "course.id = student_progress_chalanges.course_id"
      )
      .leftJoinAndSelect(
        (database) =>
          database
            .select("COUNT(*) as pined, a.id as pined_assignment_id")
            .from(Assigment, "a")
            .leftJoin("a.pined_by_students", "pined_by_students")
            // .andWhere("pined_by_students.id = :student_id", { student_id })
            .groupBy("a.id, pined_by_students.id"),
        "pined_assignment",
        "assignment.id = pined_assignment.pined_assignment_id"
      )
      .select([
        "assignment.id as id",
        "assignment.createdAt as createdAt",
        "assignment.name as name",
        "assignment.type as type",
        "assignment.status as status",
        "assignment.duration as duration",
        "assignment.start_date as start_date",
        "assignment.end_date as end_date",
        "assignment.close_date as close_date",
        "assignment.courseId as courseId",
        "student_progress_chalanges.completed_chalanges * 100 / course_chalanges.chalanges as course_progress",
        "pined_assignment.*",
      ])
      .skip(pageOptionsDto.skip)
      .take(pageOptionsDto.take);

    const raws = await queryBuilder.getRawMany();
    const itemCount = await queryBuilder.getCount();

    const pageMetaDto = new PageMetaDto({ itemCount, pageOptionsDto });

    return new PageDto(raws, pageMetaDto);
  }
}
