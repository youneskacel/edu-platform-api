import { MigrationInterface, QueryRunner } from "typeorm";
import { PostgresConnectionOptions } from "typeorm/driver/postgres/PostgresConnectionOptions"

export class StudentLastVisitedUnitAndLesson1694349116126 implements MigrationInterface {
    name = 'StudentLastVisitedUnitAndLesson1694349116126'

    public async up(queryRunner: QueryRunner): Promise<void> {
        const { schema } = queryRunner.connection.options as PostgresConnectionOptions;
        await queryRunner.query(`ALTER TABLE "${schema}"."students" ADD "lessonId" uuid`);
        await queryRunner.query(`ALTER TABLE "${schema}"."students" ADD "unitId" uuid`);
        await queryRunner.query(`ALTER TABLE "${schema}"."students" ADD CONSTRAINT "FK_4fff76d805eea4bd3d10d9bfd18" FOREIGN KEY ("lessonId") REFERENCES "${schema}"."lessons"("id") ON DELETE SET NULL ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "${schema}"."students" ADD CONSTRAINT "FK_33b70cd9fc87de9443730a7a89a" FOREIGN KEY ("unitId") REFERENCES "${schema}"."course_units"("id") ON DELETE SET NULL ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        const { schema } = queryRunner.connection.options as PostgresConnectionOptions;
        await queryRunner.query(`ALTER TABLE "${schema}"."students" DROP CONSTRAINT "FK_33b70cd9fc87de9443730a7a89a"`);
        await queryRunner.query(`ALTER TABLE "${schema}"."students" DROP CONSTRAINT "FK_4fff76d805eea4bd3d10d9bfd18"`);
        await queryRunner.query(`ALTER TABLE "${schema}"."students" DROP COLUMN "unitId"`);
        await queryRunner.query(`ALTER TABLE "${schema}"."students" DROP COLUMN "lessonId"`);
    }

}
