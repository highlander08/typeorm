import type { MigrationInterface, QueryRunner } from "typeorm";

export class CreateUserTable1759297514863 implements MigrationInterface {
    name = 'CreateUserTable1759297514863'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE \`users\` (\`id\` varchar(36) NOT NULL, \`username\` varchar(255) NOT NULL, \`password\` varchar(255) NOT NULL, \`authStrategy\` enum ('local', 'google', 'facebook') NOT NULL DEFAULT 'local', \`createdAt\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6), \`updatedAt\` datetime(6) NOT NULL DEFAULT CURRENT_TIMESTAMP(6) ON UPDATE CURRENT_TIMESTAMP(6), INDEX \`IDX_99a84e7891bf3ec64142b0c8ba\` (\`authStrategy\`), UNIQUE INDEX \`IDX_fe0bb3f6520ee0469504521e71\` (\`username\`), PRIMARY KEY (\`id\`)) ENGINE=InnoDB`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP INDEX \`IDX_fe0bb3f6520ee0469504521e71\` ON \`users\``);
        await queryRunner.query(`DROP INDEX \`IDX_99a84e7891bf3ec64142b0c8ba\` ON \`users\``);
        await queryRunner.query(`DROP TABLE \`users\``);
    }

}
