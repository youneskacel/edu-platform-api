import { Inject, Injectable } from "@nestjs/common";
import { DataSource, SelectQueryBuilder } from "typeorm";

import { CONNECTION } from "../../../tenancy/tenancy.symbols";
import { LessonSearchOptions } from "../../apis/manager-api/lesson-manager-api/dtos/lesson-search-option.dto";
import { BaseService } from "../../utils/base/base.service";
import { Order } from "../../utils/constants/order.enum";
import { PageDto } from "../../utils/dtos/page.dto";
import { PageMetaDto } from "../../utils/dtos/page-meta.dto";
import { CodeAssignment } from "./code-assignment.entity";

@Injectable()
export class CodeAssignmentService extends BaseService<CodeAssignment> {
  constructor(@Inject(CONNECTION) connection: DataSource) {
    super(CodeAssignment, connection.getRepository(CodeAssignment));
  }

  async getList(pageOptionsDto: LessonSearchOptions): Promise<PageDto<CodeAssignment>> {
    const queryBuilder = this.getRepository().createQueryBuilder("code");

    this.applyOptionalFilters(queryBuilder, pageOptionsDto)
      .orderBy("code.createdAt", Order.ASC)
      .skip(pageOptionsDto.skip)
      .take(pageOptionsDto.take);

    const itemCount = await queryBuilder.getCount();
    const { entities } = await queryBuilder.getRawAndEntities();

    const pageMetaDto = new PageMetaDto({ itemCount, pageOptionsDto });

    return new PageDto(entities, pageMetaDto);
  }

  private applyOptionalFilters(
    query: SelectQueryBuilder<CodeAssignment>,
    filters: LessonSearchOptions
  ): SelectQueryBuilder<CodeAssignment> {
    const { name } = filters;
    if (name)
      query.andWhere(`code.name ILIKE :name`, {
        name: `%${name}%`,
      });
    return query;
  }
}
