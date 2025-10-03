import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateCatTable1759534026790 implements MigrationInterface {
    name = 'CreateCatTable1759534026790'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE \`cat\` (\`id\` varchar(36) NOT NULL, \`name\` varchar(255) NOT NULL, \`age\` int NOT NULL, \`breed\` varchar(255) NOT NULL, PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP TABLE \`cat\``);
    }

}
