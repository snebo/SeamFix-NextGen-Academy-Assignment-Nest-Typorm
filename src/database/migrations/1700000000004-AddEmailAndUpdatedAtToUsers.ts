import { MigrationInterface, QueryRunner, TableColumn } from 'typeorm';

export class AddEmailAndUpdatedAtToUsers1700000000004 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.addColumns('users', [
      new TableColumn({
        name: 'email',
        type: 'varchar',
        isNullable: false,
        isUnique: true,
      }),
      new TableColumn({
        name: 'updated_at',
        type: 'timestamp',
        isNullable: true,
        default: 'CURRENT_TIMESTAMP',
      }),
    ]);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.dropColumn('users', 'updated_at');
    await queryRunner.dropColumn('users', 'email');
  }
}
