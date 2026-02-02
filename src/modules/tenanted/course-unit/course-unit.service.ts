import { Inject, Injectable } from "@nestjs/common";
import { DataSource, SelectQueryBuilder } from "typeorm";

import { CONNECTION } from "../../../tenancy/tenancy.symbols";
import { CourseUnitSearchOptions } from "../../apis/manager-api/course-unit-manager-api/dtos/course-unit-search-option.dto";
import { BaseService } from "../../utils/base/base.service";
import { Order } from "../../utils/constants/order.enum";
import { PageDto } from "../../utils/dtos/page.dto";
import { PageMetaDto } from "../../utils/dtos/page-meta.dto";
import { CourseProgress } from "../course-progress/course-progress.entity";
import { CourseUnit } from "./course-unit.entity";

@Injectable()
export class CourseUnitService extends BaseService<CourseUnit> {
  constructor(@Inject(CONNECTION) private connection: DataSource) {
    super(CourseUnit, connection.getRepository(CourseUnit));
  }

  async getByStudentAndCourse(student_id: string, course_id: string): Promise<CourseUnit[]> {
    const queryBuilder = this.getRepository()
      .createQueryBuilder("u")
      .andWhere("u.active = true")
      .leftJoin("u.courses", "courses")
      .andWhere("courses.id = :course_id", { course_id })
      .select("u.*, student_progress_chalanges.completed_chalanges * 100 / units_chalanges.chalanges as progress")
      .leftJoin(
        (database) =>
          database
            .select("COUNT(completed_chalanges.id) as completed_chalanges, units.id as units_id")
            .from(CourseProgress, "course-progress")
            .leftJoin("course-progress.student", "student")
            .where("student.id = :student_progress_id", { student_progress_id: student_id })
            .leftJoin("course-progress.completed_chalanges", "completed_chalanges")
            .leftJoin("completed_chalanges.lesson", "lesson")
            .leftJoin("lesson.units", "units")
            .groupBy("completed_chalanges.id, units.id"),
        "student_progress_chalanges",
        "u.id = student_progress_chalanges.units_id"
      )
      .leftJoin(
        (database) =>
          database
            .select("COUNT(contents.id) as chalanges, course-unit.id as unit_id")
            .from(CourseUnit, "course-unit")
            .leftJoin("course-unit.lessons", "lessons")
            .leftJoin("lessons.contents", "contents")
            .leftJoin("contents.validations", "validations")
            .having("COUNT(validations.id) > 0")
            .groupBy("contents.id, course-unit.id"),
        "units_chalanges",
        "u.id = units_chalanges.unit_id"
      );

    return queryBuilder.getRawMany();
  }

  async getList(pageOptionsDto: CourseUnitSearchOptions): Promise<PageDto<CourseUnit>> {
    const queryBuilder = this.getRepository().createQueryBuilder("unit");

    this.applyOptionalFilters(queryBuilder, pageOptionsDto)
      .orderBy("unit.createdAt", Order.ASC)
      .skip(pageOptionsDto.skip)
      .take(pageOptionsDto.take);

    const itemCount = await queryBuilder.getCount();
    const { entities } = await queryBuilder.getRawAndEntities();

    const pageMetaDto = new PageMetaDto({ itemCount, pageOptionsDto });

    return new PageDto(entities, pageMetaDto);
  }

  private applyOptionalFilters(
    query: SelectQueryBuilder<CourseUnit>,
    filters: CourseUnitSearchOptions
  ): SelectQueryBuilder<CourseUnit> {
    const { name, course_id } = filters;
    if (course_id)
      query.innerJoin("unit.courses", "courses").andWhere(`courses.id = :course_id`, {
        course_id,
      });
    if (name)
      query.andWhere(`unit.name ILIKE :name`, {
        name: `%${name}%`,
      });
    return query;
  }
}
