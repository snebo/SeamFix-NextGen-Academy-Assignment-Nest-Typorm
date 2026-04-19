import { Module } from '@nestjs/common';
import { ReviewsService } from './review.service';
import { ReviewController } from './review.controller';
import { Review } from 'src/database/entities';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [TypeOrmModule.forFeature([Review])],
  controllers: [ReviewController],
  providers: [ReviewsService],
})
export class ReviewModule {}
