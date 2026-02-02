import { DataSource, DataSourceOptions } from "typeorm";

import { ConfigurationService } from "../../modules/configurations/configuration.service";

export const BASE_TENANTED_SCHEMA = "tenant_base";

const configurationService = new ConfigurationService();

export const dataSourceOptions: DataSourceOptions = {
  name: "default",
  type: "postgres",
  entities: ["dist/modules/core/**/*.entity{.ts,.js}"],
  migrations: ["dist/providers/database/migrations/*.js"],
  subscribers: ["src/subscriber/**/*{.ts,.js}"],
  migrationsRun: true,
  synchronize: false,
  ...configurationService.getDBConfiguration(),
};
export const dataSourceOptionsTenanted: DataSourceOptions = {
  ...dataSourceOptions,
  schema: BASE_TENANTED_SCHEMA,
  entities: ["dist/modules/tenanted/**/*.entity.js"],
  migrations: ["dist/providers/database/migrations/tenanted/*.js"],
};

const dataSource = new DataSource(dataSourceOptions);
export default dataSource;
