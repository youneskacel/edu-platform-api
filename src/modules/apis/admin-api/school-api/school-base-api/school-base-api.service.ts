import { Injectable } from "@nestjs/common";
import { ILike } from "typeorm";

import { SchoolMangerService } from "../../../../managers/school-manager/school-manager.service";
import { School } from "../../../../tenanted/school/school.entity";
import { PageDto } from "../../../../utils/dtos/page.dto";
import { CreateSchoolDto } from "../dtos/create-school.dto";
import { SchoolOptionDto } from "../dtos/school-option.dto";

@Injectable()
export class SchoolBaseApiService {
  constructor(private schoolManagerService: SchoolMangerService) {}
  async createSchool(dto: CreateSchoolDto): Promise<School> {
    return this.schoolManagerService.create(dto);
  }

  async getSchools(pageOptionsDto: SchoolOptionDto): Promise<PageDto<School>> {
    return this.schoolManagerService.getSchools(pageOptionsDto, {
      name: ILike(`%${pageOptionsDto.name}%`),
    });
  }
}
