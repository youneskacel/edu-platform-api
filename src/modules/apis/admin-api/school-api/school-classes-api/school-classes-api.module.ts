import { Module } from "@nestjs/common";

import { OrganizationCustomizationModule } from "../../../../core/organization-customization/organization-customization.module";
import { SchoolMangerModule } from "../../../../managers/school-manager/school-manager.module";
import { ClassModule } from "../../../../tenanted/class/class.module";
import { SchoolModule } from "../../../../tenanted/school/school.module";
import { SchoolClassesApiController } from "./school-classes-api.controller";
import { SchoolClassesApiService } from "./school-classes-api.service";

@Module({
  imports: [ClassModule, SchoolModule, SchoolMangerModule, OrganizationCustomizationModule],
  providers: [SchoolClassesApiService],
  controllers: [SchoolClassesApiController],
})
export class SchoolClassesApiModule {}
