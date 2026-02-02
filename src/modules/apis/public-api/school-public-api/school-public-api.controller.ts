import { Controller, Get, Param, ParseUUIDPipe } from "@nestjs/common";
import { ApiHeader, ApiTags } from "@nestjs/swagger";

import { SchoolMangerService } from "../../../managers/school-manager/school-manager.service";
import { School } from "../../../tenanted/school/school.entity";

@ApiTags("School API (PUBLIC)")
@ApiHeader({ name: "x-tenant-id" })
@Controller("school")
export class SchoolPublicApiController {
  constructor(private schoolService: SchoolMangerService) {}
  @Get("/:school_id")
  async getTenant(@Param("school_id", new ParseUUIDPipe()) id: string): Promise<School> {
    return this.schoolService.getSchool(id);
  }
}
