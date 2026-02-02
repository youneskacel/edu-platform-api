import { Global, Module, Scope } from "@nestjs/common";
import { REQUEST } from "@nestjs/core";
import { DataSource } from "typeorm/data-source";

import { RequestWithMeta } from "../modules/utils/interfaces/request-with-meta.interface";
import { CONNECTION } from "./tenancy.symbols";
import { getTenantConnection } from "./tenancy.utils";

const connectionFactory = {
  provide: CONNECTION,
  scope: Scope.REQUEST,
  useFactory: async (request: RequestWithMeta): Promise<DataSource> => {
    const { org_id } = request;

    if (!org_id) return;
    const connection = getTenantConnection(org_id);
    await connection.initialize();
    return connection;
  },
  inject: [REQUEST],
};

@Global()
@Module({
  providers: [connectionFactory],
  exports: [CONNECTION],
})
export class TenancyModule {}
