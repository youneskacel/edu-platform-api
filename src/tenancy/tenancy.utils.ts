import { DataSource } from "typeorm";
import { PostgresConnectionOptions } from "typeorm/driver/postgres/PostgresConnectionOptions";

import { dataSourceOptionsTenanted } from "../providers/database/database.config";

export function getTenantConnection(tenantId: string): DataSource {
  const connectionName = `tenant_${tenantId}`;

  return new DataSource({
    ...(dataSourceOptionsTenanted as PostgresConnectionOptions),
    schema: connectionName,
  });
}
