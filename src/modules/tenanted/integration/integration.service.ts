import { Inject, Injectable } from "@nestjs/common";
import { DataSource, SelectQueryBuilder } from "typeorm";

import { CONNECTION } from "../../../tenancy/tenancy.symbols";
import { IntegrationSearchOptions } from "../../apis/manager-api/integration-manager-api/dtos/content-integration-search-option.dto";
import { BaseService } from "../../utils/base/base.service";
import { Order } from "../../utils/constants/order.enum";
import { PageDto } from "../../utils/dtos/page.dto";
import { PageMetaDto } from "../../utils/dtos/page-meta.dto";
import { Integration } from "./integration.entity";

@Injectable()
export class IntegrationService extends BaseService<Integration> {
  constructor(@Inject(CONNECTION) connection: DataSource) {
    super(Integration, connection.getRepository(Integration));
  }

  async getList(pageOptionsDto: IntegrationSearchOptions): Promise<PageDto<Integration>> {
    const queryBuilder = this.getRepository().createQueryBuilder("integrations");

    this.applyOptionalFilters(queryBuilder, pageOptionsDto)
      .orderBy("integrations.createdAt", Order.ASC)
      .skip(pageOptionsDto.skip)
      .take(pageOptionsDto.take);

    const itemCount = await queryBuilder.getCount();
    const { entities } = await queryBuilder.getRawAndEntities();

    const pageMetaDto = new PageMetaDto({ itemCount, pageOptionsDto });

    return new PageDto(entities, pageMetaDto);
  }

  private applyOptionalFilters(
    query: SelectQueryBuilder<Integration>,
    filters: IntegrationSearchOptions
  ): SelectQueryBuilder<Integration> {
    const { name } = filters;
    if (name)
      query.andWhere(`integrations.name ILIKE :name`, {
        name: `%${name}%`,
      });
    return query;
  }
}
