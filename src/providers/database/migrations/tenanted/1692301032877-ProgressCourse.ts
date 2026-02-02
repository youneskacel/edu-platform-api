import { MigrationInterface, QueryRunner } from "typeorm";
import { PostgresConnectionOptions } from "typeorm/driver/postgres/PostgresConnectionOptions";

export class ProgressCourse1692301032877 implements MigrationInterface {
  name = "ProgressCourse1692301032877";

  public async up(queryRunner: QueryRunner): Promise<void> {
    const { schema } = queryRunner.connection.options as PostgresConnectionOptions;
    await queryRunner.query(
      `ALTER TABLE "${schema}"."course-progress" DROP CONSTRAINT "FK_294fee2a726662c4c2438e07eaa"`
    );
    await queryRunner.query(
      `ALTER TABLE "${schema}"."course-progress" DROP CONSTRAINT "FK_3fbda6c674b99313a8ec71177ae"`
    );
    await queryRunner.query(
      `ALTER TABLE "${schema}"."course-progress" DROP CONSTRAINT "FK_de90fa95cb34ddf3238e04e5b8c"`
    );
    await queryRunner.query(`ALTER TABLE "${schema}"."courses" DROP CONSTRAINT "FK_9597df3fc3527ac6cc8e38290bb"`);
    await queryRunner.query(`ALTER TABLE "${schema}"."course-progress" DROP COLUMN "unitId"`);
    await queryRunner.query(`ALTER TABLE "${schema}"."course-progress" DROP COLUMN "courseId"`);
    await queryRunner.query(`ALTER TABLE "${schema}"."courses" ADD "preview" character varying`);
    await queryRunner.query(`ALTER TABLE "${schema}"."course_units" ADD "avatar" character varying`);
    await queryRunner.query(
      `ALTER TABLE "${schema}"."lessons" ADD "tips" character varying array NOT NULL DEFAULT '{}'`
    );
    await queryRunner.query(
      `ALTER TABLE "${schema}"."course-progress" ADD CONSTRAINT "FK_294fee2a726662c4c2438e07eaa" FOREIGN KEY ("studentId") REFERENCES "${schema}"."students"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`
    );
    await queryRunner.query(
      `ALTER TABLE "${schema}"."courses" ADD CONSTRAINT "FK_9597df3fc3527ac6cc8e38290bb" FOREIGN KEY ("certificateId") REFERENCES "${schema}"."course_certificates"("id") ON DELETE CASCADE ON UPDATE NO ACTION`
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    const { schema } = queryRunner.connection.options as PostgresConnectionOptions;
    await queryRunner.query(`ALTER TABLE "${schema}"."courses" DROP CONSTRAINT "FK_9597df3fc3527ac6cc8e38290bb"`);
    await queryRunner.query(
      `ALTER TABLE "${schema}"."course-progress" DROP CONSTRAINT "FK_294fee2a726662c4c2438e07eaa"`
    );
    await queryRunner.query(`ALTER TABLE "${schema}"."lessons" DROP COLUMN "tips"`);
    await queryRunner.query(`ALTER TABLE "${schema}"."course_units" DROP COLUMN "avatar"`);
    await queryRunner.query(`ALTER TABLE "${schema}"."courses" DROP COLUMN "preview"`);
    await queryRunner.query(`ALTER TABLE "${schema}"."course-progress" ADD "courseId" uuid`);
    await queryRunner.query(`ALTER TABLE "${schema}"."course-progress" ADD "unitId" uuid`);
    await queryRunner.query(
      `ALTER TABLE "${schema}"."courses" ADD CONSTRAINT "FK_9597df3fc3527ac6cc8e38290bb" FOREIGN KEY ("certificateId") REFERENCES "${schema}"."course_certificates"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`
    );
    await queryRunner.query(
      `ALTER TABLE "${schema}"."course-progress" ADD CONSTRAINT "FK_de90fa95cb34ddf3238e04e5b8c" FOREIGN KEY ("courseId") REFERENCES "${schema}"."courses"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`
    );
    await queryRunner.query(
      `ALTER TABLE "${schema}"."course-progress" ADD CONSTRAINT "FK_3fbda6c674b99313a8ec71177ae" FOREIGN KEY ("unitId") REFERENCES "${schema}"."course_units"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`
    );
    await queryRunner.query(
      `ALTER TABLE "${schema}"."course-progress" ADD CONSTRAINT "FK_294fee2a726662c4c2438e07eaa" FOREIGN KEY ("studentId") REFERENCES "${schema}"."students"("id") ON DELETE CASCADE ON UPDATE CASCADE`
    );
  }
}
