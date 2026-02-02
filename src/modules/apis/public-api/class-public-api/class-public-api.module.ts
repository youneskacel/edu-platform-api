import { Module } from "@nestjs/common";

import { ClassPublicApiController } from "./class-public-api.controller";
import { SchoolClassManagerModule } from "../../../managers/school-class-manager/school-class-manager.module";

@Module({
  imports: [SchoolClassManagerModule],
  controllers: [ClassPublicApiController],
})
export class ClassPublicApiModule {}
