import { Controller, Get } from '@nestjs/common';
import { BooksService } from './books.service';

@Controller('genres')
export class GenresController {
  constructor(private readonly booksService: BooksService) {}

  @Get()
  findAll() {
    return this.booksService.findGenres();
  }
}