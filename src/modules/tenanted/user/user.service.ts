import { Inject, Injectable } from "@nestjs/common";
import { DataSource, SelectQueryBuilder } from "typeorm";

import { CONNECTION } from "../../../tenancy/tenancy.symbols";
import { UserOptionDto } from "../../apis/admin-api/user-api/dtos/user-options.dto";
import { BaseService } from "../../utils/base/base.service";
import { Order } from "../../utils/constants/order.enum";
import { PageDto } from "../../utils/dtos/page.dto";
import { PageMetaDto } from "../../utils/dtos/page-meta.dto";
import { PageOptionsDto } from "../../utils/dtos/page-option.dto";
import { Role } from "./enums/role.enum";
import { User } from "./user.entity";

@Injectable()
export class UserService extends BaseService<User> {
  constructor(@Inject(CONNECTION) connection: DataSource) {
    super(User, connection.getRepository(User));
  }

  async getUsers(pageOptionsDto: UserOptionDto): Promise<PageDto<User>> {
    const queryBuilder = this.applyOptionalFilters(this.getRepository().createQueryBuilder("u"), pageOptionsDto)
      .orderBy("u.createdAt", Order.ASC)
      .skip(pageOptionsDto.skip)
      .take(pageOptionsDto.take);

    const itemCount = await queryBuilder.getCount();
    const { entities } = await queryBuilder.getRawAndEntities();

    const pageMetaDto = new PageMetaDto({ itemCount, pageOptionsDto });

    return new PageDto(entities, pageMetaDto);
  }

  async getBySchool(pageOptionsDto: PageOptionsDto, school_id: string): Promise<PageDto<User>> {
    const queryBuilder = this.getRepository()
      .createQueryBuilder("u")
      .innerJoin("u.schools", "schools")
      .where("schools.id = :school_id", { school_id })
      .orderBy("u.createdAt", Order.ASC)
      .skip(pageOptionsDto.skip)
      .take(pageOptionsDto.take);

    const itemCount = await queryBuilder.getCount();
    const { entities } = await queryBuilder.getRawAndEntities();

    const pageMetaDto = new PageMetaDto({ itemCount, pageOptionsDto });

    return new PageDto(entities, pageMetaDto);
  }

  private applyOptionalFilters(query: SelectQueryBuilder<User>, filters: UserOptionDto): SelectQueryBuilder<User> {
    const { name, email, role } = filters;
    if (name && name.split(" ")[0]) {
      query.andWhere("u.first_name = :first_name", { first_name: name.split(" ")[0] });
    }
    if (name && name.split(" ")[1]) {
      query.andWhere("u.last_name = :last_name", { last_name: name.split(" ")[1] });
    }
    if (email) {
      query.andWhere("u.email = :email", { email });
    }
    if (role) {
      query.andWhere("u.role =  :role", { role });
    }

    return query;
  }
}
