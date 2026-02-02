import { Module } from "@nestjs/common";

import { ConfigurationModule } from "../../modules/configurations/configuration.module";
import { GoogleClassesService } from "./google-classes.service";

@Module({
  imports: [ConfigurationModule],
  controllers: [],
  providers: [GoogleClassesService],
  exports: [GoogleClassesService],
})
export class GoogleClassesModule {}
