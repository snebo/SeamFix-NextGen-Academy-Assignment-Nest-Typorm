import { Controller, Get } from '@nestjs/common';
import { ReviewsService } from './review.service';

@Controller('reviews')
export class ReviewController {
  constructor(private readonly reviewsService: ReviewsService) {}

  @Get('with-user-book')
  getReviewsWithUserAndBook() {
    return this.reviewsService.getReviewsWithUserAndBook();
  }
}
