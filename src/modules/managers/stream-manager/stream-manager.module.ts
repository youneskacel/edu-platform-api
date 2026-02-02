import { Module } from "@nestjs/common";

import { StreamModule } from "../../tenanted/stream/stream.module";
import { SchoolClassManagerModule } from "../school-class-manager/school-class-manager.module";
import { StudentManagerModule } from "../student-manager/student-manager.module";
import { StreamManagerService } from "./stream-manager.service";

@Module({
  imports: [StreamModule, SchoolClassManagerModule, StudentManagerModule],
  providers: [StreamManagerService],
  exports: [StreamManagerService],
})
export class StreamManagerModule {}
