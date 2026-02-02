import { MigrationInterface, QueryRunner } from "typeorm";

export class Base1681456462095 implements MigrationInterface {
    name = 'Base1681456462095'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "organization-customization" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "description" character varying, "welcome_message" text, "theme" json DEFAULT '{}', "custom_group_name" character varying, CONSTRAINT "PK_2309f8646cf0b1e3442eed1cc43" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "organization-setting" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "language" character varying NOT NULL DEFAULT 'en', "marketplace_content_allowed" boolean NOT NULL DEFAULT false, "github_login_allowed" boolean NOT NULL DEFAULT false, "google_login_allowed" boolean NOT NULL DEFAULT false, "invite_only" boolean NOT NULL DEFAULT false, "chat_allowed" boolean NOT NULL DEFAULT false, "gallery_allowed" boolean NOT NULL DEFAULT false, "global_gallery_allowed" boolean NOT NULL DEFAULT false, CONSTRAINT "PK_188d69053bdc8917a800d6e42db" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "organizations" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "email" character varying, "name" character varying NOT NULL, "title" character varying NOT NULL DEFAULT '', "address" character varying, "url" character varying, "avatar" character varying, "cover" character varying, "contactId" uuid, "settingId" uuid, "customizationId" uuid, CONSTRAINT "UQ_9b7ca6d30b94fef571cff876884" UNIQUE ("name"), CONSTRAINT "REL_79e33d333614ada648362c89f6" UNIQUE ("contactId"), CONSTRAINT "REL_7ef371d88966ffc1eb1b0818fb" UNIQUE ("settingId"), CONSTRAINT "REL_0f98a3c9551fb9f200538e7fe5" UNIQUE ("customizationId"), CONSTRAINT "PK_6b031fcd0863e3f6b44230163f9" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TABLE "organization-contacts" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(), "email" character varying, "title" character varying, "name" character varying, "phone" character varying, CONSTRAINT "PK_1374f5d42adf6f9d1d9c8bd18eb" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TABLE "organizations" ADD CONSTRAINT "FK_79e33d333614ada648362c89f66" FOREIGN KEY ("contactId") REFERENCES "organization-contacts"("id") ON DELETE CASCADE ON UPDATE CASCADE`);
        await queryRunner.query(`ALTER TABLE "organizations" ADD CONSTRAINT "FK_7ef371d88966ffc1eb1b0818fb0" FOREIGN KEY ("settingId") REFERENCES "organization-setting"("id") ON DELETE CASCADE ON UPDATE CASCADE`);
        await queryRunner.query(`ALTER TABLE "organizations" ADD CONSTRAINT "FK_0f98a3c9551fb9f200538e7fe5b" FOREIGN KEY ("customizationId") REFERENCES "organization-customization"("id") ON DELETE CASCADE ON UPDATE CASCADE`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "organizations" DROP CONSTRAINT "FK_0f98a3c9551fb9f200538e7fe5b"`);
        await queryRunner.query(`ALTER TABLE "organizations" DROP CONSTRAINT "FK_7ef371d88966ffc1eb1b0818fb0"`);
        await queryRunner.query(`ALTER TABLE "organizations" DROP CONSTRAINT "FK_79e33d333614ada648362c89f66"`);
        await queryRunner.query(`DROP TABLE "organization-contacts"`);
        await queryRunner.query(`DROP TABLE "organizations"`);
        await queryRunner.query(`DROP TABLE "organization-setting"`);
        await queryRunner.query(`DROP TABLE "organization-customization"`);
    }

}
