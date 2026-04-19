import { Controller, Get } from '@nestjs/common';
import { BookService } from './book.service';

@Controller('books')
export class BookController {
  constructor(private readonly booksService: BookService) {}

  @Get('with-review-count')
  getBooksWithReviewCount() {
    return this.booksService.getBooksWithReviewCount();
  }
}
