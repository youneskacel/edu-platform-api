import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";

import { Stream } from "./stream.entity";
import { StreamService } from "./stream.service";

@Module({
  imports: [TypeOrmModule.forFeature([Stream])],
  providers: [StreamService],
  exports: [StreamService],
})
export class StreamModule {}
