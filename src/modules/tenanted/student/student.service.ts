import { Inject, Injectable, NotFoundException } from "@nestjs/common";
import { DataSource, SelectQueryBuilder } from "typeorm";

import { CONNECTION } from "../../../tenancy/tenancy.symbols";
import { SchoolSearchOptions } from "../../apis/manager-api/school-student-manager-api/dtos/school-search-options.dto";
import { MyClassmateSearchOptions } from "../../apis/student-api/student-classmate-api/dtos/my-courses-search-options.dto";
import { BaseService } from "../../utils/base/base.service";
import { Order } from "../../utils/constants/order.enum";
import { PageDto } from "../../utils/dtos/page.dto";
import { PageMetaDto } from "../../utils/dtos/page-meta.dto";
import { Class } from "../class/class.entity";
import { Student } from "./student.entity";
import { PageOptionsDto } from "../../utils/dtos/page-option.dto";
import { MessageDto } from "../../utils/dtos/message.dto";
import { LastVisitedData } from "./interfaces";

@Injectable()
export class StudentService extends BaseService<Student> {
  constructor(@Inject(CONNECTION) private connection: DataSource) {
    super(Student, connection.getRepository(Student));
  }

  async getPending(class_id: string, pageOptionsDto: PageOptionsDto): Promise<PageDto<Student>> {
    const queryBuilder = this.getRepository()
      .createQueryBuilder("s")
      .innerJoin("s.pendings", "pendings")
      .innerJoin("pendings.class", "class")
      .where("class.id = :class_id", { class_id })
      .orderBy("s.createdAt", Order.ASC)
      .skip(pageOptionsDto.skip)
      .take(pageOptionsDto.take);

    const itemCount = await queryBuilder.getCount();
    const { entities } = await queryBuilder.getRawAndEntities();

    const pageMetaDto = new PageMetaDto({ itemCount, pageOptionsDto });

    return new PageDto(entities, pageMetaDto);
  }

  async getByClass(class_id: string, pageOptionsDto: PageOptionsDto): Promise<PageDto<Student>> {
    const queryBuilder = this.getRepository()
      .createQueryBuilder("s")
      .innerJoin("s.classes", "classes")
      .leftJoinAndSelect("s.account", "account")
      .where("classes.id = :class_id", { class_id })
      .orderBy("s.createdAt", Order.ASC)
      .skip(pageOptionsDto.skip)
      .take(pageOptionsDto.take);

    const itemCount = await queryBuilder.getCount();
    const { entities } = await queryBuilder.getRawAndEntities();

    const pageMetaDto = new PageMetaDto({ itemCount, pageOptionsDto });

    return new PageDto(entities, pageMetaDto);
  }

  async getBySchool(school_id: string, pageOptionsDto: SchoolSearchOptions): Promise<PageDto<Student>> {
    const queryBuilder = this.getRepository()
      .createQueryBuilder("s")
      .innerJoin("s.school", "schools")
      .leftJoinAndSelect("s.account", "account")
      .leftJoinAndSelect("s.socials", "socials")
      .where("schools.id = :school_id", { school_id });

    this.applyOptionalFilters(queryBuilder, pageOptionsDto)
      .orderBy("s.createdAt", Order.ASC)
      .skip(pageOptionsDto.skip)
      .take(pageOptionsDto.take);

    const itemCount = await queryBuilder.getCount();
    const { entities } = await queryBuilder.getRawAndEntities();

    const pageMetaDto = new PageMetaDto({ itemCount, pageOptionsDto });

    return new PageDto(entities, pageMetaDto);
  }

  async getClassmates(student_id: string, pageOptionsDto: MyClassmateSearchOptions): Promise<PageDto<Student>> {
    const first_name = pageOptionsDto.name && pageOptionsDto.name.split(" ")[0];
    const last_name = pageOptionsDto.name && pageOptionsDto.name.split(" ")[1];
    const queryBuilder = this.getRepository().createQueryBuilder("s");

    const subQuery = this.connection
      .getRepository(Class)
      .createQueryBuilder("c")
      .select("c.id")
      .innerJoin("c.students", "students")
      .where("students.id = :student_id", { student_id });

    queryBuilder
      .orderBy("s.createdAt", Order.ASC)
      .skip(pageOptionsDto.skip)
      .andWhere("")
      .take(pageOptionsDto.take)
      .innerJoin("s.classes", "classes")
      .where(`classes.id IN (${subQuery.getQuery()})`)
      .where("s.id != :my_id", { my_id: student_id })
      .leftJoinAndSelect("s.socials", "socials")
      .setParameters(subQuery.getParameters());

    if (pageOptionsDto.class_id) {
      queryBuilder.andWhere("classes.id = :class_id", { class_id: pageOptionsDto.class_id });
    }

    if (first_name)
      queryBuilder.andWhere(`s.first_name ILIKE :first_name`, {
        first_name: `%${first_name}%`,
      });
    if (last_name)
      queryBuilder.andWhere(`s.last_name ILIKE :last_name`, {
        last_name: `%${last_name}%`,
      });

    const itemCount = await queryBuilder.getCount();
    const { entities } = await queryBuilder.getRawAndEntities();

    const pageMetaDto = new PageMetaDto({ itemCount, pageOptionsDto });

    return new PageDto(entities, pageMetaDto);
  }

  private applyOptionalFilters(
    query: SelectQueryBuilder<Student>,
    filters: SchoolSearchOptions
  ): SelectQueryBuilder<Student> {
    const { class_id, name, email } = filters;
    const first_name = name && name.split(" ")[0];
    const last_name = name && name.split(" ")[1];
    if (class_id && class_id.length > 0)
      query.innerJoin("s.classes", "classes").where("classes.id= :class_id", {
        class_id: class_id,
      });
    if (email) query.andWhere(`account.email ILIKE :email`, { email: `%${email}%` });
    if (first_name)
      query.andWhere(`s.first_name ILIKE :first_name`, {
        first_name: `%${first_name}%`,
      });
    if (last_name)
      query.andWhere(`s.last_name ILIKE :last_name`, {
        last_name: `%${last_name}%`,
      });
    return query;
  }

  async getLastVisitedData(student_id: string, course_id: string): Promise<LastVisitedData> {
    const data = await this.getRepository().createQueryBuilder("s")
    .select("s.lessonId, s.unitId, s.courseId")
    .where("s.id = :student_id", { student_id })
    .leftJoinAndSelect("s.course", "course")
    .andWhere("course.id = :course_id", { course_id })
    .getRawOne()

    if (!data) throw new NotFoundException(`Student ${student_id} doesn't have relation with course ${course_id}`);

    const { lessonId: lastVisitedLessonId, unitId: lastVisitedUnitId, courseId: lastVisitedCourseId } = data;
    return { lastVisitedLessonId, lastVisitedUnitId, lastVisitedCourseId };
  }

  async updateLastVisitedData(student_id: string, { lesson, unit, course }) {
    await this.getRepository()
    .createQueryBuilder()
    .update(Student)
    .set({ lesson, unit, course })
    .where("id = :student_id", { student_id })
    .execute();

    return new MessageDto("last visited data updated successfully");
  }
}
