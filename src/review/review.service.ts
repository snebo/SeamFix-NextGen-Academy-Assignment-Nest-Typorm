import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Review } from 'src/database/entities';
import { Repository } from 'typeorm';

@Injectable()
export class ReviewsService {
  constructor(
    @InjectRepository(Review)
    private readonly reviewRepository: Repository<Review>,
  ) {}

  async getReviewsWithUserAndBook() {
    return this.reviewRepository
      .createQueryBuilder('review')
      .innerJoin('review.user', 'user')
      .innerJoin('review.book', 'book')
      .select([
        'user.name AS user_name',
        'book.title AS book_title',
        'review.rating AS rating',
        'review.comment AS comment',
      ])
      .getRawMany();
  }
}
