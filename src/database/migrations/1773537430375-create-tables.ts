import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateTables1773537430375 implements MigrationInterface {
    name = 'CreateTables1773537430375'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            CREATE TABLE "borrowers" (
                "id" uuid NOT NULL DEFAULT uuid_generate_v4(),
                "name" character varying(255) NOT NULL,
                "email" character varying(255) NOT NULL,
                "password" character varying(255) NOT NULL,
                "registered_date" TIMESTAMP NOT NULL DEFAULT now(),
                "created_at" TIMESTAMP NOT NULL DEFAULT now(),
                "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
                CONSTRAINT "UQ_9714fe82510c5c6d237eb7421f0" UNIQUE ("email"),
                CONSTRAINT "PK_81e4cddf7ab4dbd5e79a8f84031" PRIMARY KEY ("id")
            )
        `);
        await queryRunner.query(`
            CREATE INDEX "IDX_066b65e313181f18b2e2ba8541" ON "borrowers" ("name")
        `);
        await queryRunner.query(`
            CREATE TYPE "public"."borrowing_records_status_enum" AS ENUM('ACTIVE', 'RETURNED')
        `);
        await queryRunner.query(`
            CREATE TABLE "borrowing_records" (
                "id" uuid NOT NULL DEFAULT uuid_generate_v4(),
                "checkout_date" TIMESTAMP NOT NULL,
                "due_date" TIMESTAMP NOT NULL,
                "return_date" TIMESTAMP,
                "status" "public"."borrowing_records_status_enum" NOT NULL DEFAULT 'ACTIVE',
                "created_at" TIMESTAMP NOT NULL DEFAULT now(),
                "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
                "book_id" uuid,
                "borrower_id" uuid,
                CONSTRAINT "PK_0e9bc2031e0199ba80e30250149" PRIMARY KEY ("id")
            )
        `);
        await queryRunner.query(`
            CREATE INDEX "IDX_2f1f950fc9aca74505122ec78d" ON "borrowing_records" ("book_id")
        `);
        await queryRunner.query(`
            CREATE INDEX "IDX_c6a7b7feb35e3195c0c2ea8dfb" ON "borrowing_records" ("borrower_id")
        `);
        await queryRunner.query(`
            CREATE INDEX "IDX_61c41bca849810980b7e8c0249" ON "borrowing_records" ("status")
        `);
        await queryRunner.query(`
            CREATE TABLE "books" (
                "id" uuid NOT NULL DEFAULT uuid_generate_v4(),
                "title" character varying(255) NOT NULL,
                "author" character varying(255) NOT NULL,
                "isbn" character varying(20) NOT NULL,
                "available_quantity" integer NOT NULL DEFAULT '0',
                "shelf_location" character varying(100) NOT NULL,
                "created_at" TIMESTAMP NOT NULL DEFAULT now(),
                "updated_at" TIMESTAMP NOT NULL DEFAULT now(),
                CONSTRAINT "UQ_54337dc30d9bb2c3fadebc69094" UNIQUE ("isbn"),
                CONSTRAINT "UQ_758b39df34dcc7e6769f75926f8" UNIQUE ("title", "author"),
                CONSTRAINT "PK_f3f2f25a099d24e12545b70b022" PRIMARY KEY ("id")
            )
        `);
        await queryRunner.query(`
            CREATE INDEX "IDX_3cd818eaf734a9d8814843f119" ON "books" ("title")
        `);
        await queryRunner.query(`
            CREATE INDEX "IDX_4675aad2c57a7a793d26afbae9" ON "books" ("author")
        `);
        await queryRunner.query(`
            CREATE UNIQUE INDEX "IDX_54337dc30d9bb2c3fadebc6909" ON "books" ("isbn")
        `);
        await queryRunner.query(`
            ALTER TABLE "borrowing_records"
            ADD CONSTRAINT "FK_2f1f950fc9aca74505122ec78dd" FOREIGN KEY ("book_id") REFERENCES "books"("id") ON DELETE CASCADE ON UPDATE NO ACTION
        `);
        await queryRunner.query(`
            ALTER TABLE "borrowing_records"
            ADD CONSTRAINT "FK_c6a7b7feb35e3195c0c2ea8dfbc" FOREIGN KEY ("borrower_id") REFERENCES "borrowers"("id") ON DELETE CASCADE ON UPDATE NO ACTION
        `);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            ALTER TABLE "borrowing_records" DROP CONSTRAINT "FK_c6a7b7feb35e3195c0c2ea8dfbc"
        `);
        await queryRunner.query(`
            ALTER TABLE "borrowing_records" DROP CONSTRAINT "FK_2f1f950fc9aca74505122ec78dd"
        `);
        await queryRunner.query(`
            DROP INDEX "public"."IDX_54337dc30d9bb2c3fadebc6909"
        `);
        await queryRunner.query(`
            DROP INDEX "public"."IDX_4675aad2c57a7a793d26afbae9"
        `);
        await queryRunner.query(`
            DROP INDEX "public"."IDX_3cd818eaf734a9d8814843f119"
        `);
        await queryRunner.query(`
            DROP TABLE "books"
        `);
        await queryRunner.query(`
            DROP INDEX "public"."IDX_61c41bca849810980b7e8c0249"
        `);
        await queryRunner.query(`
            DROP INDEX "public"."IDX_c6a7b7feb35e3195c0c2ea8dfb"
        `);
        await queryRunner.query(`
            DROP INDEX "public"."IDX_2f1f950fc9aca74505122ec78d"
        `);
        await queryRunner.query(`
            DROP TABLE "borrowing_records"
        `);
        await queryRunner.query(`
            DROP TYPE "public"."borrowing_records_status_enum"
        `);
        await queryRunner.query(`
            DROP INDEX "public"."IDX_066b65e313181f18b2e2ba8541"
        `);
        await queryRunner.query(`
            DROP TABLE "borrowers"
        `);
    }

}
