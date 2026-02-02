import { Module } from "@nestjs/common";

import { StreamModule } from "../../../tenanted/stream/stream.module";
import { StudentStreamsApiController } from "./student-streams-api.controller";
import { StudentStreamsApiService } from "./student-streams-api.services";

@Module({
  imports: [StreamModule],
  providers: [StudentStreamsApiService],
  controllers: [StudentStreamsApiController],
})
export class StudentStreamsApiModule {}
