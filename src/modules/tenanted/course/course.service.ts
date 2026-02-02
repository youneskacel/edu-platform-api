import { Inject, Injectable } from "@nestjs/common";
import { DataSource, SelectQueryBuilder } from "typeorm";

import { CONNECTION } from "../../../tenancy/tenancy.symbols";
import { CourseSearchOptions } from "../../apis/manager-api/course-manager-api/dtos/course-search-option.dto";
import { MyCoursesSearchOptions } from "../../apis/student-api/student-courses-api/dtos/my-courses-search-options.dto";
import { BaseService } from "../../utils/base/base.service";
import { Order } from "../../utils/constants/order.enum";
import { PageDto } from "../../utils/dtos/page.dto";
import { PageMetaDto } from "../../utils/dtos/page-meta.dto";
import { Course } from "./course.entity";
import { CourseProgress } from "../course-progress/course-progress.entity";

@Injectable()
export class CourseService extends BaseService<Course> {
  constructor(@Inject(CONNECTION) connection: DataSource) {
    super(Course, connection.getRepository(Course));
  }

  async getList(pageOptionsDto: CourseSearchOptions): Promise<PageDto<Course>> {
    const queryBuilder = this.getRepository().createQueryBuilder("course");

    this.applyOptionalFilters(queryBuilder, pageOptionsDto)
      .orderBy("course.createdAt", Order.ASC)
      .skip(pageOptionsDto.skip)
      .take(pageOptionsDto.take);

    const itemCount = await queryBuilder.getCount();
    const { entities } = await queryBuilder.getRawAndEntities();

    const pageMetaDto = new PageMetaDto({ itemCount, pageOptionsDto });

    return new PageDto(entities, pageMetaDto);
  }

  async checkStudentAccess(student_id: string, course_id: string): Promise<boolean> {
    // WAITING A.C. HOW IT SHOULD BE DONE !!!
    return true;
  }

  async findByStudent(student_id: string, pageOptionsDto: MyCoursesSearchOptions): Promise<PageDto<Course>> {
    const queryBuilder = this.applyOptionalFilters(
      this.getRepository()
        .createQueryBuilder("c")
        .distinct()
        .andWhere("c.public = true")
        .andWhere("c.active = true")
        .select(
          "lessons_in_course.total_lessons, course_likes.likes_count, me_like.liked liked, course_rating.rating as my_rating, c.*, student_progress_chalanges.completed_chalanges * 100 / course_chalanges.chalanges as progress"
        )
        .leftJoin("c.units", "units")
        .leftJoin("units.lessons", "lessons")
        .leftJoinAndSelect(
          (database) =>
            database
              .select("COUNT(likes.id) as likes_count, course.id as course_id")
              .from(Course, "course")
              .leftJoin("course.likes", "likes")
              .groupBy("course.id"),
          "course_likes",
          "c.id = course_likes.course_id"
        )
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
          "c.id = course_chalanges.course_id"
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
          "c.id = student_progress_chalanges.course_id"
        )
        .leftJoinAndSelect(
          (database) =>
            database
              .select("ratings.rating as rating, course.id as course_id")
              .from(Course, "course")
              .leftJoin("course.ratings", "ratings")
              .leftJoin("ratings.student", "student")
              .andWhere("student.id = :student_id", { student_id }),
          "course_rating",
          "c.id = course_rating.course_id"
        )
        .leftJoinAndSelect(
          (database) =>
            database
              .select("likes.liked, course.id as course_id")
              .from(Course, "course")
              .leftJoin("course.likes", "likes"),
          "me_like",
          "c.id = me_like.course_id"
        )
        .innerJoinAndSelect(
          (database) =>
            database
              .select("COUNT(lessons.id) as total_lessons, course.id as course_id")
              .from(Course, "course")
              .leftJoin("course.units", "units")
              .leftJoin("units.lessons", "lessons")
              .groupBy("course.id"),
          "lessons_in_course",
          "c.id = lessons_in_course.course_id"
        ),
      pageOptionsDto
    )
      .orderBy("c.createdAt", Order.ASC)
      .offset(pageOptionsDto.skip)
      .limit(pageOptionsDto.take);

    const data = await queryBuilder.getRawMany();
    const itemCount = await queryBuilder.getCount();

    const pageMetaDto = new PageMetaDto({ itemCount, pageOptionsDto });

    return new PageDto(data, pageMetaDto);
  }

  async getCourseContent(course_id: string): Promise<Course> {
    const queryBuilder = this.getRepository()
      .createQueryBuilder("course")
      .leftJoinAndSelect("course.units", "units", "units.active = :actie", { active: true })
      .leftJoinAndSelect("units.lessons", "lessons");

    return queryBuilder.getOne();
  }

  async findAllPublic(pageOptionsDto: CourseSearchOptions): Promise<PageDto<Course>> {
    const queryBuilder = this.getRepository().createQueryBuilder("course");

    this.applyOptionalFilters(queryBuilder, pageOptionsDto)
      .andWhere({ public: true, active: true })
      .orderBy("course.createdAt", Order.ASC)
      .skip(pageOptionsDto.skip)
      .take(pageOptionsDto.take);

    const itemCount = await queryBuilder.getCount();
    const { entities } = await queryBuilder.getRawAndEntities();

    const pageMetaDto = new PageMetaDto({ itemCount, pageOptionsDto });

    return new PageDto(entities, pageMetaDto);
  }

  private applyOptionalFilters(
    query: SelectQueryBuilder<Course>,
    filters: CourseSearchOptions
  ): SelectQueryBuilder<Course> {
    const { name, school_id, class_id } = filters;
    if (school_id)
      query.innerJoin("course.schools", "schools").andWhere(`schools.id = :school_id`, {
        school_id,
      });
    if (class_id)
      query.innerJoin("course.classes", "classes").andWhere(`classes.id IN (:...class_ids)`, {
        class_ids: class_id.split(","),
      });
    if (name)
      query.andWhere(`course.name ILIKE :name`, {
        name: `%${name}%`,
      });
    return query;
  }
}
