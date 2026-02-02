import { Inject, Injectable } from "@nestjs/common";
import { DataSource, ILike } from "typeorm";

import { CONNECTION } from "../../../tenancy/tenancy.symbols";
import { ClassSearchOptions } from "../../apis/manager-api/school-class-manager-api/dtos/class-search-option.dto";
import { MyClassesSearchOptions } from "../../apis/student-api/students-classes-api/dtos/my-class-search-options.dto";
import { BaseService } from "../../utils/base/base.service";
import { Order } from "../../utils/constants/order.enum";
import { PageDto } from "../../utils/dtos/page.dto";
import { PageMetaDto } from "../../utils/dtos/page-meta.dto";
import { PageOptionsDto } from "../../utils/dtos/page-option.dto";
import { Class } from "./class.entity";

@Injectable()
export class ClassService extends BaseService<Class> {
  constructor(@Inject(CONNECTION) connection: DataSource) {
    super(Class, connection.getRepository(Class));
  }

  async getClass(class_id: string): Promise<Class> {
    const queryBuilder = this.getRepository()
      .createQueryBuilder("c")
      .where("c.id = :class_id", { class_id })
      .leftJoinAndSelect("c.school", "school")
      .leftJoinAndSelect("c.setting", "setting")
      .leftJoinAndSelect("c.mentors", "mentors")
      .select([
        "c",
        "school.id",
        "school.name",
        "school.country",
        "school.city",
        "setting.request_join_enable",
        "setting.share_token",
        "mentors.id",
        "mentors.email",
        "mentors.first_name",
        "mentors.last_name",
        "mentors.avatar",
      ]);

    return await queryBuilder.getOne();
  }

  async getBySchool(school_id: string, pageOptionsDto: PageOptionsDto & ClassSearchOptions): Promise<PageDto<Class>> {
    const queryBuilder = this.getRepository()
      .createQueryBuilder("c")
      .innerJoin("c.school", "school")
      .select("stutents_in_class.total_students, courses_in_class.total_courses, c.*")
      .where("school.id = :school_id", { school_id })
      .andWhere({ name: ILike(`%${pageOptionsDto.name || ""}%`) })
      .innerJoinAndSelect(
        (database) =>
          database
            .select("COUNT(student.id) as total_students, class.id as class_id")
            .from(Class, "class")
            .leftJoin("class.students", "student")
            .groupBy("class.id"),
        "stutents_in_class",
        "c.id = stutents_in_class.class_id"
      )
      .innerJoinAndSelect(
        (database) =>
          database
            .select("COUNT(courses.id) as total_courses, class.id as class_id")
            .from(Class, "class")
            .leftJoin("class.courses", "courses")
            .groupBy("class.id"),
        "courses_in_class",
        "c.id = courses_in_class.class_id"
      )
      .orderBy("c.createdAt", Order.ASC)
      .skip(pageOptionsDto.skip)
      .take(pageOptionsDto.take);

    const data = await queryBuilder.getRawMany();

    const itemCount = await queryBuilder.getCount();

    const pageMetaDto = new PageMetaDto({ itemCount, pageOptionsDto });

    return new PageDto(data, pageMetaDto);
  }

  async getByStudent(student_id: string, pageOptionsDto: MyClassesSearchOptions): Promise<PageDto<Class>> {
    const queryBuilder = this.getRepository()
      .createQueryBuilder("c")
      .innerJoin("c.students", "student")
      .where("student.id = :student_id", { student_id })
      .andWhere({ name: ILike(`%${pageOptionsDto.name || ""}%`) })
      .leftJoinAndSelect("c.students", "students")
      .orderBy("c.createdAt", Order.ASC)
      .skip(pageOptionsDto.skip)
      .take(pageOptionsDto.take);

    const { entities } = await queryBuilder.getRawAndEntities();
    const itemCount = await queryBuilder.getCount();

    const pageMetaDto = new PageMetaDto({ itemCount, pageOptionsDto });

    return new PageDto(entities, pageMetaDto);
  }
}
