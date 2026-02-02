import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common";
import { EventEmitterModule } from "@nestjs/event-emitter";

import { LoggerModule } from "./logger/logger.module";
import { AdminApiModule } from "./modules/apis/admin-api/admin-api.module";
import { AuthUserApiModule } from "./modules/apis/auth-api/auth-user-api.module";
import { ManagerApiModule } from "./modules/apis/manager-api/manager-api.module";
import { PublicApiModule } from "./modules/apis/public-api/public-api.module";
import { StudentApiModule } from "./modules/apis/student-api/student-api.module";
import { TenantApiModule } from "./modules/apis/tenant-api/tenant-api.module";
import { ConfigurationModule } from "./modules/configurations/configuration.module";
import { OrganizationModule } from "./modules/core/organization/organization.module";
import { EmailsManagerModule } from "./modules/managers/emails-manager/emails-manager.module";
import { PostgressModule } from "./providers/database/postgres.module";
import { TenancyMiddleware } from "./tenancy/tenancy.middleware";
import { TenancyModule } from "./tenancy/tenancy.module";

@Module({
  imports: [
    ConfigurationModule,
    PostgressModule,
    EventEmitterModule.forRoot(),
    EmailsManagerModule,
    TenancyModule,
    PublicApiModule,
    LoggerModule,
    AuthUserApiModule,
    OrganizationModule,
    TenantApiModule,
    AdminApiModule,
    ManagerApiModule,
    StudentApiModule,
  ],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer): void {
    consumer.apply(TenancyMiddleware).exclude("tenant", "health").forRoutes("*");
  }
}
