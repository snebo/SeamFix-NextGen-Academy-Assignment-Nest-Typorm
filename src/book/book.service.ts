import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Book } from 'src/database/entities';
import { Repository } from 'typeorm';

@Injectable()
export class BookService {
  constructor(
    @InjectRepository(Book)
    private readonly bookRepository: Repository<Book>,
  ) {}

  async getBooksWithReviewCount() {
    return this.bookRepository
      .createQueryBuilder('book')
      .leftJoin('book.reviews', 'review')
      .select('book.title', 'title')
      .addSelect('book.author', 'author')
      .addSelect('COUNT(review.id)', 'review_count')
      .groupBy('book.id')
      .addGroupBy('book.title')
      .addGroupBy('book.author')
      .getRawMany();
  }
}
