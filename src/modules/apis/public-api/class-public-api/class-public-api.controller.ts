import { Controller, Get, Param, ParseUUIDPipe } from "@nestjs/common";
import { ApiHeader, ApiTags } from "@nestjs/swagger";

import { SchoolClassManagerService } from "../../../managers/school-class-manager/school-class-manager.service";
import { Class } from "../../../tenanted/class/class.entity";

@ApiTags("CLASS API (PUBLIC)")
@ApiHeader({ name: "x-tenant-id" })
@Controller("class")
export class ClassPublicApiController {
  constructor(private classService: SchoolClassManagerService) {}
  @Get("/:join_code")
  async getClassByShareToken(@Param("join_code") join_code: string): Promise<Class> {
    return this.classService.getClassByShareToken(join_code);
  }
}
