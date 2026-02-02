import { MigrationInterface, QueryRunner } from "typeorm";
import { PostgresConnectionOptions } from "typeorm/driver/postgres/PostgresConnectionOptions"

export class StudentsCourseRelation1694635180898 implements MigrationInterface {
    name = 'StudentsCourseRelation1694635180898'

    public async up(queryRunner: QueryRunner): Promise<void> {
        const { schema } = queryRunner.connection.options as PostgresConnectionOptions;
        await queryRunner.query(`ALTER TABLE "${schema}"."students" ADD "courseId" uuid`);
        await queryRunner.query(`ALTER TABLE "${schema}"."students" ADD CONSTRAINT "FK_448cf5bf72943cda0ff722bc7b7" FOREIGN KEY ("courseId") REFERENCES "${schema}"."courses"("id") ON DELETE SET NULL ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        const { schema } = queryRunner.connection.options as PostgresConnectionOptions;
        await queryRunner.query(`ALTER TABLE "${schema}"."students" DROP CONSTRAINT "FK_448cf5bf72943cda0ff722bc7b7"`);
        await queryRunner.query(`ALTER TABLE "${schema}"."students" DROP COLUMN "courseId"`);
    }

}
