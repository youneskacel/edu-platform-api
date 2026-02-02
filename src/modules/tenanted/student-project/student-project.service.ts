import { Inject, Injectable } from "@nestjs/common";
import { DataSource, SelectQueryBuilder } from "typeorm";

import { CONNECTION } from "../../../tenancy/tenancy.symbols";
import { MyPublicProjectSearchOptions } from "../../apis/student-api/student-project-api/dtos/public-project-search.dto";
import { MyProjectSearchOptions } from "../../apis/student-api/student-project-api/dtos/search-project.dto";
import { BaseService } from "../../utils/base/base.service";
import { Order } from "../../utils/constants/order.enum";
import { PageDto } from "../../utils/dtos/page.dto";
import { PageMetaDto } from "../../utils/dtos/page-meta.dto";
import { StudentProject } from "./student-project.entity";

@Injectable()
export class StudentProjectService extends BaseService<StudentProject> {
  constructor(@Inject(CONNECTION) private connection: DataSource) {
    super(StudentProject, connection.getRepository(StudentProject));
  }

  async getPublicProjects(pageOptionsDto: MyPublicProjectSearchOptions): Promise<PageDto<StudentProject>> {
    const queryBuilder = this.getRepository().createQueryBuilder("project").where("project.public = true");

    if (pageOptionsDto.student_id) {
      queryBuilder
        .innerJoin("project.student", "student")
        .andWhere("student.id = :student_id", { student_id: pageOptionsDto.student_id });
    }

    if (pageOptionsDto.class_id) {
      queryBuilder
        .innerJoin("student.classes", "classes")
        .andWhere("classes.id = :class_id", { class_id: pageOptionsDto.class_id });
    }

    if (pageOptionsDto.title) {
      queryBuilder.andWhere("project.title = :title", { title: pageOptionsDto.title });
    }

    queryBuilder
      .leftJoinAndSelect("project.student", "student")
      .orderBy("project.createdAt", Order.ASC)
      .skip(pageOptionsDto.skip)
      .take(pageOptionsDto.take);

    const itemCount = await queryBuilder.getCount();
    const { entities } = await queryBuilder.getRawAndEntities();

    const pageMetaDto = new PageMetaDto({ itemCount, pageOptionsDto });

    return new PageDto(entities, pageMetaDto);
  }

  async getByStudent(student_id: string, pageOptionsDto: MyProjectSearchOptions): Promise<PageDto<StudentProject>> {
    const queryBuilder = this.getRepository()
      .createQueryBuilder("project")
      .innerJoin("project.student", "student")
      .where("student.id = :student_id", { student_id });

    this.applyOptionalFilters(queryBuilder, pageOptionsDto)
      .orderBy("project.createdAt", Order.ASC)
      .skip(pageOptionsDto.skip)
      .take(pageOptionsDto.take);

    const itemCount = await queryBuilder.getCount();
    const { entities } = await queryBuilder.getRawAndEntities();

    const pageMetaDto = new PageMetaDto({ itemCount, pageOptionsDto });

    return new PageDto(entities, pageMetaDto);
  }

  private applyOptionalFilters(
    query: SelectQueryBuilder<StudentProject>,
    filters: MyProjectSearchOptions
  ): SelectQueryBuilder<StudentProject> {
    const { username, title, class_id, public: project_publicity } = filters;
    if (title) {
      query.andWhere(`project.title ILIKE :title`, {
        title: `%${title}%`,
      });
    }
    if (username) {
      query.innerJoin("project.student", "student").andWhere(`student.username ILIKE :username`, {
        username,
      });
    }
    if (project_publicity) {
      query.andWhere(`student.username ILIKE :project_publicity`, {
        project_publicity,
      });
    }
    if (class_id) {
      query
        .innerJoin("project.student", "student")
        .leftJoin("student.classes", "classes")
        .andWhere(`classes.id ILIKE :class_id`, {
          class_id,
        });
    }
    return query;
  }
}
