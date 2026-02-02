import { Inject, Injectable } from "@nestjs/common";
import { DataSource /* SelectQueryBuilder */ } from "typeorm";

import { CONNECTION } from "../../../tenancy/tenancy.symbols";
import { BaseService } from "../../utils/base/base.service";
import { Order } from "../../utils/constants/order.enum";
import { PageDto } from "../../utils/dtos/page.dto";
import { PageMetaDto } from "../../utils/dtos/page-meta.dto";
import { PageOptionsDto } from "../../utils/dtos/page-option.dto";
import { Stream } from "./stream.entity";

@Injectable()
export class StreamService extends BaseService<Stream> {
  constructor(@Inject(CONNECTION) connection: DataSource) {
    super(Stream, connection.getRepository(Stream));
  }

  async getByStudent(student_id: string, pageOptionsDto: PageOptionsDto): Promise<PageDto<Stream>> {
    const queryBuilder = this.getRepository()
      .createQueryBuilder("stream")
      .innerJoin("stream.students", "students")
      .andWhere("students.id = :student_id", { student_id })
      .orderBy("stream.createdAt", Order.ASC)
      .skip(pageOptionsDto.skip)
      .take(pageOptionsDto.take);

    const itemCount = await queryBuilder.getCount();
    const { entities } = await queryBuilder.getRawAndEntities();
    const pageMetaDto = new PageMetaDto({ itemCount, pageOptionsDto });
    return new PageDto(entities, pageMetaDto);
  }
}
