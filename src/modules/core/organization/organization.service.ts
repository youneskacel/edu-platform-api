import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";

import dataSource from "../../../providers/database/database.config";
import { getTenantConnection } from "../../../tenancy/tenancy.utils";
import { BaseService } from "../../utils/base/base.service";
import { Order } from "../../utils/constants/order.enum";
import { PageDto } from "../../utils/dtos/page.dto";
import { PageMetaDto } from "../../utils/dtos/page-meta.dto";
import { PageOptionsDto } from "../../utils/dtos/page-option.dto";
import { Organization } from "./organization.entity";

@Injectable()
export class OrganizationService extends BaseService<Organization> {
  constructor(@InjectRepository(Organization) public repository: Repository<Organization>) {
    super(Organization, repository);
  }

  async getOrganizationsList(pageOptionsDto: PageOptionsDto): Promise<PageDto<Organization>> {
    const queryBuilder = this.getRepository()
      .createQueryBuilder("o")
      .orderBy("o.createdAt", Order.ASC)
      .skip(pageOptionsDto.skip)
      .take(pageOptionsDto.take);

    const itemCount = await queryBuilder.getCount();
    const { entities } = await queryBuilder.getRawAndEntities();

    const pageMetaDto = new PageMetaDto({ itemCount, pageOptionsDto });

    return new PageDto(entities, pageMetaDto);
  }

  async createTenant(org: Organization): Promise<Organization> {
    if (!dataSource.isInitialized) {
      await dataSource.initialize();
      // make log of problem
      return;
    }

    const schemaName = `tenant_${org.id}`;
    await dataSource.manager.query(`CREATE SCHEMA IF NOT EXISTS "${schemaName}"`);
    dataSource.destroy();

    const connection = getTenantConnection(org.id);
    await connection.initialize();
    await connection.runMigrations();
    await connection.destroy();

    return org;
  }
}
