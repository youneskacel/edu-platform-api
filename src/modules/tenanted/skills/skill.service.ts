import { Inject, Injectable } from "@nestjs/common";
import { DataSource, SelectQueryBuilder } from "typeorm";

import { CONNECTION } from "../../../tenancy/tenancy.symbols";
import { SkillSearchOptions } from "../../apis/manager-api/skill-manager-api/dtos/skill-search-option.dto";
import { BaseService } from "../../utils/base/base.service";
import { Order } from "../../utils/constants/order.enum";
import { PageDto } from "../../utils/dtos/page.dto";
import { PageMetaDto } from "../../utils/dtos/page-meta.dto";
import { Skill } from "./skill.entity";

@Injectable()
export class SkillService extends BaseService<Skill> {
  constructor(@Inject(CONNECTION) connection: DataSource) {
    super(Skill, connection.getRepository(Skill));
  }

  async getList(pageOptionsDto: SkillSearchOptions): Promise<PageDto<Skill>> {
    const queryBuilder = this.getRepository().createQueryBuilder("skills");

    this.applyOptionalFilters(queryBuilder, pageOptionsDto)
      .orderBy("skills.createdAt", Order.ASC)
      .skip(pageOptionsDto.skip)
      .take(pageOptionsDto.take);

    const itemCount = await queryBuilder.getCount();
    const { entities } = await queryBuilder.getRawAndEntities();

    const pageMetaDto = new PageMetaDto({ itemCount, pageOptionsDto });

    return new PageDto(entities, pageMetaDto);
  }

  private applyOptionalFilters(
    query: SelectQueryBuilder<Skill>,
    filters: SkillSearchOptions
  ): SelectQueryBuilder<Skill> {
    const { name } = filters;
    if (name)
      query.andWhere(`lesson.name ILIKE :name`, {
        name: `%${name}%`,
      });
    return query;
  }
}
