import { MigrationInterface, QueryRunner } from "typeorm";

export class InitSchema1796067762051 implements MigrationInterface {
  name = "InitSchema1796067762051";

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "events" ADD "city" character varying(64) NOT NULL`,
    );
    await queryRunner.query(`ALTER TABLE "events" DROP COLUMN "address"`);
    await queryRunner.query(
      `ALTER TABLE "events" ADD "address" character varying(64) NOT NULL`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "events" DROP COLUMN "address"`);
    await queryRunner.query(
      `ALTER TABLE "events" ADD "address" character varying(255) NOT NULL`,
    );
    await queryRunner.query(`ALTER TABLE "events" DROP COLUMN "city"`);
  }
}
