import { Module } from "@nestjs/common";

import { ConfigurationModule } from "../../modules/configurations/configuration.module";
import { S3Service } from "./s3.service";

@Module({
  imports: [ConfigurationModule],
  providers: [S3Service],
  exports: [S3Service],
})
export class S3Module {}
