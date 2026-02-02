import { Inject, Injectable } from "@nestjs/common";
import { DataSource, FindOptionsWhere, SelectQueryBuilder } from "typeorm";

import { CONNECTION } from "../../../tenancy/tenancy.symbols";
import { SearchSchoolPageOption } from "../../apis/manager-api/school-manager-api/dtos/search-school-page-option.dto";
import { BaseService } from "../../utils/base/base.service";
import { Order } from "../../utils/constants/order.enum";
import { PageDto } from "../../utils/dtos/page.dto";
import { PageMetaDto } from "../../utils/dtos/page-meta.dto";
import { PageOptionsDto } from "../../utils/dtos/page-option.dto";
import { School } from "./school.entity";

@Injectable()
export class SchoolService extends BaseService<School> {
  constructor(@Inject(CONNECTION) connection: DataSource) {
    super(School, connection.getRepository(School));
  }

  async getSchools(pageOptionsDto: PageOptionsDto, findOptions?: FindOptionsWhere<School>): Promise<PageDto<School>> {
    const queryBuilder = this.getRepository()
      .createQueryBuilder("s")
      .where(findOptions || {})
      .orderBy("s.createdAt", Order.ASC)
      .skip(pageOptionsDto.skip)
      .take(pageOptionsDto.take);

    const itemCount = await queryBuilder.getCount();
    const { entities } = await queryBuilder.getRawAndEntities();

    const pageMetaDto = new PageMetaDto({ itemCount, pageOptionsDto });

    return new PageDto(entities, pageMetaDto);
  }

  async getTeachersCount(school_id: string): Promise<number> {
    const queryBuilder = this.getRepository()
      .createQueryBuilder("s")
      .select("COUNT(*)", "teachers")
      .where("s.id = :school_id", { school_id })
      .innerJoin("s.teachers", "users");

    return (await queryBuilder.getRawOne()).teachers || 0;
  }

  async getStudentsCount(school_id: string): Promise<number> {
    const queryBuilder = this.getRepository()
      .createQueryBuilder("s")
      .select("COUNT(*)", "teachers")
      .where("s.id = :school_id", { school_id })
      .innerJoin("s.students", "students");

    return (await queryBuilder.getRawOne()).teachers || 0;
  }

  async findByTeacher(pageOptionsDto: SearchSchoolPageOption, user_id: string): Promise<PageDto<School>> {
    const queryBuilder = this.applyOptionalFilters(
      this.getRepository()
        .createQueryBuilder("s")
        .leftJoinAndSelect("s.teachers", "users")
        .where("users.id = :user_id", { user_id })
        .andWhere("s.name ILIKE :name", { name: `%${pageOptionsDto.name || ""}%` })
        .orderBy("s.createdAt", Order.ASC)
        .skip(pageOptionsDto.skip)
        .take(pageOptionsDto.take),
      pageOptionsDto
    );

    const itemCount = await queryBuilder.getCount();
    const { entities } = await queryBuilder.getRawAndEntities();

    const pageMetaDto = new PageMetaDto({ itemCount, pageOptionsDto });

    return new PageDto(entities, pageMetaDto);
  }

  private applyOptionalFilters(
    query: SelectQueryBuilder<School>,
    filters: SearchSchoolPageOption
  ): SelectQueryBuilder<School> {
    const { name } = filters;
    if (name)
      query.andWhere(`course.name ILIKE :name`, {
        name: `%${name}%`,
      });
    return query;
  }
}
