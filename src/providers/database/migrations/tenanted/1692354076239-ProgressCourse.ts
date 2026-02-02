import { MigrationInterface, QueryRunner } from "typeorm";
import { PostgresConnectionOptions } from "typeorm/driver/postgres/PostgresConnectionOptions";

export class ProgressCourse1692354076239 implements MigrationInterface {
  name = "ProgressCourse1692354076239";

  public async up(queryRunner: QueryRunner): Promise<void> {
    const { schema } = queryRunner.connection.options as PostgresConnectionOptions;
    await queryRunner.query(
      `ALTER TABLE "${schema}"."course-progress" DROP CONSTRAINT "FK_294fee2a726662c4c2438e07eaa"`
    );
    await queryRunner.query(`ALTER TABLE "${schema}"."course-progress" DROP COLUMN "studentId"`);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    const { schema } = queryRunner.connection.options as PostgresConnectionOptions;
    await queryRunner.query(`ALTER TABLE "${schema}"."course-progress" ADD "studentId" uuid`);
    await queryRunner.query(
      `ALTER TABLE "${schema}"."course-progress" ADD CONSTRAINT "FK_294fee2a726662c4c2438e07eaa" FOREIGN KEY ("studentId") REFERENCES "${schema}"."students"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`
    );
  }
}
