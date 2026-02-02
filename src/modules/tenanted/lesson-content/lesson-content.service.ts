import { Inject, Injectable } from "@nestjs/common";
import { DataSource, SelectQueryBuilder } from "typeorm";

import { CONNECTION } from "../../../tenancy/tenancy.symbols";
import { BaseService } from "../../utils/base/base.service";
import { Order } from "../../utils/constants/order.enum";
import { LessonContent } from "./lesson-content.entity";

@Injectable()
export class LessonContentService extends BaseService<LessonContent> {
  constructor(@Inject(CONNECTION) connection: DataSource) {
    super(LessonContent, connection.getRepository(LessonContent));
  }

  async getList({ lesson_id }: { lesson_id: string }): Promise<LessonContent[]> {
    const queryBuilder = this.getRepository().createQueryBuilder("content");

    this.applyOptionalFilters(queryBuilder, { lesson_id })
      .orderBy("content.createdAt", Order.ASC)
      .leftJoinAndSelect("content.integrations", "integrations")
      .leftJoinAndSelect("content.validations", "validations");

    const { entities } = await queryBuilder.getRawAndEntities();

    return entities;
  }

  private applyOptionalFilters(
    query: SelectQueryBuilder<LessonContent>,
    filters: { lesson_id: string }
  ): SelectQueryBuilder<LessonContent> {
    const { lesson_id } = filters;
    if (lesson_id)
      query.innerJoin("content.lesson", "lesson").andWhere(`lesson.id = :lesson_id`, {
        lesson_id,
      });
    return query;
  }
}
