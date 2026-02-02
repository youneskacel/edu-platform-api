import { DataSource } from "typeorm";

import { dataSourceOptionsTenanted } from "./database.config";

const dataSource = new DataSource(dataSourceOptionsTenanted);
export default dataSource;
