import { Inject, Injectable } from "@nestjs/common";
import { DataSource } from "typeorm";

import { CONNECTION } from "../../../tenancy/tenancy.symbols";
import { CourseAuthorSearchOptions } from "../../apis/manager-api/course-author-manager-api/dtos/course-author-search-option.dto";
import { BaseService } from "../../utils/base/base.service";
import { Order } from "../../utils/constants/order.enum";
import { PageDto } from "../../utils/dtos/page.dto";
import { PageMetaDto } from "../../utils/dtos/page-meta.dto";
import { CourseAuthor } from "./course-authors.entity";

@Injectable()
export class CourseAuthorService extends BaseService<CourseAuthor> {
  constructor(@Inject(CONNECTION) connection: DataSource) {
    super(CourseAuthor, connection.getRepository(CourseAuthor));
  }

  async getList(pageOptionsDto: CourseAuthorSearchOptions): Promise<PageDto<CourseAuthor>> {
    const queryBuilder = this.getRepository().createQueryBuilder("course-author");

    queryBuilder.orderBy("course-author.createdAt", Order.ASC).skip(pageOptionsDto.skip).take(pageOptionsDto.take);

    if (pageOptionsDto.email) {
      queryBuilder.andWhere("course-author.email = :email", { email: `%${pageOptionsDto.email || ""}%` });
    }

    if (pageOptionsDto.course_id) {
      queryBuilder
        .leftJoin("course-author.course", "course")
        .andWhere("course.id = :course_id", { course_id: pageOptionsDto.course_id });
    }

    const itemCount = await queryBuilder.getCount();
    const { entities } = await queryBuilder.getRawAndEntities();

    const pageMetaDto = new PageMetaDto({ itemCount, pageOptionsDto });

    return new PageDto(entities, pageMetaDto);
  }
}
