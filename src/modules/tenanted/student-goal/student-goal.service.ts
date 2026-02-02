import { Inject, Injectable } from "@nestjs/common";
import { DataSource, SelectQueryBuilder } from "typeorm";

import { CONNECTION } from "../../../tenancy/tenancy.symbols";
import { MyGoalSearchOptions } from "../../apis/student-api/student-goal-api/dtos/search-goal.dto";
import { BaseService } from "../../utils/base/base.service";
import { Order } from "../../utils/constants/order.enum";
import { PageDto } from "../../utils/dtos/page.dto";
import { PageMetaDto } from "../../utils/dtos/page-meta.dto";
import { StudentGoal } from "./student-goal.entity";

@Injectable()
export class StudentGoalService extends BaseService<StudentGoal> {
  constructor(@Inject(CONNECTION) private connection: DataSource) {
    super(StudentGoal, connection.getRepository(StudentGoal));
  }

  async getByStudent(student_id: string, pageOptionsDto: MyGoalSearchOptions): Promise<PageDto<StudentGoal>> {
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
    query: SelectQueryBuilder<StudentGoal>,
    filters: MyGoalSearchOptions
  ): SelectQueryBuilder<StudentGoal> {
    const { title } = filters;
    if (title) {
      query.andWhere(`project.title ILIKE :title`, {
        title: `%${title}%`,
      });
    }
    return query;
  }
}
