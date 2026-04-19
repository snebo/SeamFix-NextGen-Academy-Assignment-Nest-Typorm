import { MigrationInterface, QueryRunner, TableColumn } from 'typeorm';

export class AddRatingAndCommentToReviews1700000000006 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.addColumns('reviews', [
      new TableColumn({
        name: 'rating',
        type: 'int',
        isNullable: false,
      }),
      new TableColumn({
        name: 'comment',
        type: 'text',
        isNullable: true,
      }),
    ]);

    await queryRunner.query(`
      ALTER TABLE "reviews"
      ADD CONSTRAINT "CHK_reviews_rating_range"
      CHECK ("rating" >= 1 AND "rating" <= 5)
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE "reviews"
      DROP CONSTRAINT "CHK_reviews_rating_range"
    `);

    await queryRunner.dropColumn('reviews', 'comment');
    await queryRunner.dropColumn('reviews', 'rating');
  }
}
