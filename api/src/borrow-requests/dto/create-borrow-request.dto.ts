import { Type } from 'class-transformer';
import { IsInt, IsPositive } from 'class-validator';

export class CreateBorrowRequestDto {
  @Type(() => Number)
  @IsInt()
  @IsPositive()
  bookId: number;
}