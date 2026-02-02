import { MigrationInterface, QueryRunner } from "typeorm";
import { PostgresConnectionOptions } from "typeorm/driver/postgres/PostgresConnectionOptions";

export class ProgressStudent1692355394208 implements MigrationInterface {
  name = "ProgressStudent1692355394208";

  public async up(queryRunner: QueryRunner): Promise<void> {
    const { schema } = queryRunner.connection.options as PostgresConnectionOptions;
    await queryRunner.query(`ALTER TABLE "${schema}"."students" ADD "progressId" uuid`);
    await queryRunner.query(
      `ALTER TABLE "${schema}"."students" ADD CONSTRAINT "UQ_64296897de1b0efdd3a8628efe3" UNIQUE ("progressId")`
    );
    await queryRunner.query(
      `ALTER TABLE "${schema}"."students" ADD CONSTRAINT "FK_64296897de1b0efdd3a8628efe3" FOREIGN KEY ("progressId") REFERENCES "${schema}"."course-progress"("id") ON DELETE CASCADE ON UPDATE CASCADE`
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    const { schema } = queryRunner.connection.options as PostgresConnectionOptions;
    await queryRunner.query(`ALTER TABLE "${schema}"."students" DROP CONSTRAINT "FK_64296897de1b0efdd3a8628efe3"`);
    await queryRunner.query(`ALTER TABLE "${schema}"."students" DROP CONSTRAINT "UQ_64296897de1b0efdd3a8628efe3"`);
    await queryRunner.query(`ALTER TABLE "${schema}"."students" DROP COLUMN "progressId"`);
  }
}
