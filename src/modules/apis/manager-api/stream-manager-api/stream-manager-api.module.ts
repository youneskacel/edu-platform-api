import { Module } from "@nestjs/common";

import { StreamManagerModule } from "../../../managers/stream-manager/stream-manager.module";
import { StreamManagerApiController } from "./stream-manager-api.controller";

@Module({
  imports: [StreamManagerModule],
  controllers: [StreamManagerApiController],
})
export class StreamManagerApiModule {}
