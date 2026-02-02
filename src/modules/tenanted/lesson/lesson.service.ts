import { Inject, Injectable } from "@nestjs/common";
import { DataSource, SelectQueryBuilder } from "typeorm";

import { CONNECTION } from "../../../tenancy/tenancy.symbols";
import { LessonSearchOptions } from "../../apis/manager-api/lesson-manager-api/dtos/lesson-search-option.dto";
import { BaseService } from "../../utils/base/base.service";
import { Order } from "../../utils/constants/order.enum";
import { PageDto } from "../../utils/dtos/page.dto";
import { PageMetaDto } from "../../utils/dtos/page-meta.dto";
import { Class } from "../class/class.entity";
import { CourseProgress } from "../course-progress/course-progress.entity";
import { Lesson } from "./lesson.entity";

@Injectable()
export class LessonService extends BaseService<Lesson> {
  constructor(@Inject(CONNECTION) private connection: DataSource) {
    super(Lesson, connection.getRepository(Lesson));
  }

  async getByStudentAndUnit(student_id: string, unit_id: string): Promise<Lesson[]> {
    const queryBuilder = this.getRepository()
      .createQueryBuilder("l")
      .andWhere("l.active = true")
      .leftJoin("l.units", "units")
      .andWhere("units.id = :unit_id", { unit_id })
      .select("l.*, student_progress_chalanges.completed_chalanges * 100 / lesson_chalanges.chalanges as progress")
      .leftJoin(
        (database) =>
          database
            .select("COUNT(completed_chalanges.id) as completed_chalanges, lesson.id as lesson_id")
            .from(CourseProgress, "course-progress")
            .leftJoin("course-progress.student", "student")
            .where("student.id = :student_progress_id", { student_progress_id: student_id })
            .leftJoin("course-progress.completed_chalanges", "completed_chalanges")
            .leftJoin("completed_chalanges.lesson", "lesson")
            .groupBy("completed_chalanges.id, lesson.id"),
        "student_progress_chalanges",
        "l.id = student_progress_chalanges.lesson_id"
      )
      .leftJoin(
        (database) =>
          database
            .select("COUNT(contents.id) as chalanges, lesson.id as lesson_id")
            .from(Lesson, "lesson")
            .leftJoin("lesson.contents", "contents")
            .leftJoin("contents.validations", "validations")
            .having("COUNT(validations.id) > 0")
            .groupBy("contents.id, lesson.id"),
        "lesson_chalanges",
        "l.id = lesson_chalanges.lesson_id"
      );

    return queryBuilder.getRawMany();
  }

  async getList(pageOptionsDto: LessonSearchOptions): Promise<PageDto<Lesson>> {
    const queryBuilder = this.getRepository().createQueryBuilder("lesson");

    this.applyOptionalFilters(queryBuilder, pageOptionsDto)
      .orderBy("lesson.createdAt", Order.ASC)
      .skip(pageOptionsDto.skip)
      .take(pageOptionsDto.take);

    const itemCount = await queryBuilder.getCount();
    const { entities } = await queryBuilder.getRawAndEntities();

    const pageMetaDto = new PageMetaDto({ itemCount, pageOptionsDto });

    return new PageDto(entities, pageMetaDto);
  }

  private applyOptionalFilters(
    query: SelectQueryBuilder<Lesson>,
    filters: LessonSearchOptions
  ): SelectQueryBuilder<Lesson> {
    const { name, module_id } = filters;
    if (module_id)
      query.innerJoin("lesson.units", "course_units").andWhere(`course_units.id = :module_id`, {
        module_id,
      });
    if (name)
      query.andWhere(`lesson.name ILIKE :name`, {
        name: `%${name}%`,
      });
    return query;
  }
}
