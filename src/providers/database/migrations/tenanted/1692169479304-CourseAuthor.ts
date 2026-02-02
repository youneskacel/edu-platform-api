import { MigrationInterface, QueryRunner } from "typeorm";
import { PostgresConnectionOptions } from "typeorm/driver/postgres/PostgresConnectionOptions";

export class CourseAuthor1692169479304 implements MigrationInterface {
  name = "CourseAuthor1692169479304";

  public async up(queryRunner: QueryRunner): Promise<void> {
    const { schema } = queryRunner.connection.options as PostgresConnectionOptions;
    await queryRunner.query(`ALTER TABLE "${schema}"."course-author" ADD "courseId" uuid`);
    await queryRunner.query(`ALTER TABLE "${schema}"."course-author" DROP CONSTRAINT "UQ_d12b90dfd557c5af03bdf5e8880"`);
    await queryRunner.query(
      `ALTER TABLE "${schema}"."course-author" ADD CONSTRAINT "FK_ab22af6cdda162966bbd24e7e85" FOREIGN KEY ("courseId") REFERENCES "${schema}"."courses"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    const { schema } = queryRunner.connection.options as PostgresConnectionOptions;
    await queryRunner.query(`ALTER TABLE "${schema}"."course-author" DROP CONSTRAINT "FK_ab22af6cdda162966bbd24e7e85"`);
    await queryRunner.query(
      `ALTER TABLE "${schema}"."course-author" ADD CONSTRAINT "UQ_d12b90dfd557c5af03bdf5e8880" UNIQUE ("email")`
    );
    await queryRunner.query(`ALTER TABLE "${schema}"."course-author" DROP COLUMN "courseId"`);
  }
}
