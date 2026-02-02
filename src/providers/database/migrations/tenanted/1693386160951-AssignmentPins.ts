import { MigrationInterface, QueryRunner } from "typeorm";
import { PostgresConnectionOptions } from "typeorm/driver/postgres/PostgresConnectionOptions";

export class AssignmentPins1693386160951 implements MigrationInterface {
  name = "AssignmentPins1693386160951";

  public async up(queryRunner: QueryRunner): Promise<void> {
    const { schema } = queryRunner.connection.options as PostgresConnectionOptions;
    await queryRunner.query(`ALTER TABLE "${schema}"."assigments" DROP CONSTRAINT "FK_b93be20009530dfc23ee650b4e2"`);
    await queryRunner.query(
      `CREATE TABLE "${schema}"."students_pined_assignment_assigments" ("studentsId" uuid NOT NULL, "assigmentsId" uuid NOT NULL, CONSTRAINT "PK_35267f71b077395deb107e67515" PRIMARY KEY ("studentsId", "assigmentsId"))`
    );
    await queryRunner.query(
      `CREATE INDEX "IDX_a7abfd65256f802ddb72a017f1" ON "${schema}"."students_pined_assignment_assigments" ("studentsId") `
    );
    await queryRunner.query(
      `CREATE INDEX "IDX_0646d7ecf819f42f3e9ef960fb" ON "${schema}"."students_pined_assignment_assigments" ("assigmentsId") `
    );
    await queryRunner.query(`ALTER TABLE "${schema}"."assigments" DROP COLUMN "studentId"`);
    await queryRunner.query(
      `ALTER TABLE "${schema}"."students_pined_assignment_assigments" ADD CONSTRAINT "FK_a7abfd65256f802ddb72a017f1a" FOREIGN KEY ("studentsId") REFERENCES "${schema}"."students"("id") ON DELETE CASCADE ON UPDATE CASCADE`
    );
    await queryRunner.query(
      `ALTER TABLE "${schema}"."students_pined_assignment_assigments" ADD CONSTRAINT "FK_0646d7ecf819f42f3e9ef960fbc" FOREIGN KEY ("assigmentsId") REFERENCES "${schema}"."assigments"("id") ON DELETE CASCADE ON UPDATE CASCADE`
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    const { schema } = queryRunner.connection.options as PostgresConnectionOptions;
    await queryRunner.query(
      `ALTER TABLE "${schema}"."students_pined_assignment_assigments" DROP CONSTRAINT "FK_0646d7ecf819f42f3e9ef960fbc"`
    );
    await queryRunner.query(
      `ALTER TABLE "${schema}"."students_pined_assignment_assigments" DROP CONSTRAINT "FK_a7abfd65256f802ddb72a017f1a"`
    );
    await queryRunner.query(`ALTER TABLE "${schema}"."assigments" ADD "studentId" uuid`);
    await queryRunner.query(`DROP INDEX "${schema}"."IDX_0646d7ecf819f42f3e9ef960fb"`);
    await queryRunner.query(`DROP INDEX "${schema}"."IDX_a7abfd65256f802ddb72a017f1"`);
    await queryRunner.query(`DROP TABLE "${schema}"."students_pined_assignment_assigments"`);
    await queryRunner.query(
      `ALTER TABLE "${schema}"."assigments" ADD CONSTRAINT "FK_b93be20009530dfc23ee650b4e2" FOREIGN KEY ("studentId") REFERENCES "${schema}"."students"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`
    );
  }
}
