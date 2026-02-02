/* eslint-disable no-console */
import { INestApplication, ValidationPipe } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import { DocumentBuilder, SwaggerModule } from "@nestjs/swagger";
import { version } from "winston";

import { AppModule } from "./app.module";
import dataSource, { BASE_TENANTED_SCHEMA } from "./providers/database/database.config";
import { getTenantConnection } from "./tenancy/tenancy.utils";
import { useContainer } from "class-validator";

const validationPipeOptions = {
  whitelist: true,
  forbidNonWhitelisted: true,
  transform: true,
};

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule, {
    cors: true,
  });
  useContainer(app.select(AppModule), { fallbackOnErrors: true });
  app.enableCors({
    origin: "*",
    methods: "GET,HEAD,PUT,PATCH,POST,DELETE",
  });
  app.useGlobalPipes(new ValidationPipe(validationPipeOptions));
  await makeTenantedMigrations();
  setupSwagger(app);
  await app.listen(process.env.APP_PORT || 8000);
}
bootstrap();

function setupSwagger(app: INestApplication): void {
  const swaggerOptions = new DocumentBuilder()
    .setTitle("CodeTribe-API")
    .setDescription("Documentation for CodeTribe-API")
    .setVersion(version)
    .addBearerAuth()
    .build();
  const document = SwaggerModule.createDocument(app, swaggerOptions);

  SwaggerModule.setup("/documentation", app, document);
}

async function makeTenantedMigrations(): Promise<void> {
  try {
    await dataSource.initialize();

    if (!dataSource.isInitialized) return;

    await dataSource.manager.query(`CREATE SCHEMA IF NOT EXISTS "${BASE_TENANTED_SCHEMA}"`);

    const schemas = await dataSource.manager.query(`select schema_name as name from information_schema.schemata;`);

    for (let index = 0; index < schemas.length; index += 1) {
      const { name: schema } = schemas[index];

      if (schema.startsWith("tenant_")) {
        try {
          const tenantId = schema.replace("tenant_", "");
          const connection = await getTenantConnection(tenantId);
          await connection.initialize();
          await connection.runMigrations();
          await connection.close();
        } catch (error) {
          console.log(error);
          continue;
        }
      }
    }
  } catch (error) {
    console.error(error);
  }
}
