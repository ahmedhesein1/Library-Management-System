import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Body,
  Param,
  Query,
  UseGuards,
  ParseUUIDPipe,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { CreateBookDto } from '../../application/dtos/create-book.dto';
import { UpdateBookDto } from '../../application/dtos/update-book.dto';
import { CreateBookUseCase } from '../../application/use-cases/create-book.use-case';
import { FindBooksUseCase } from '../../application/use-cases/find-books.use-case';
import { FindOneBookUseCase } from '../../application/use-cases/find-one-book.use-case';
import { UpdateBookUseCase } from '../../application/use-cases/update-book.use-case';
import { RemoveBookUseCase } from '../../application/use-cases/remove-book.use-case';
import { AuthGuard } from '../../../../infrastructure/auth/auth.guard';

import { FindBooksQueryDto } from '../../application/dtos/find-books-query.dto';

@Controller('books')
export class BooksController {
  constructor(
    private readonly createBookUseCase: CreateBookUseCase,
    private readonly findBooksUseCase: FindBooksUseCase,
    private readonly findOneBookUseCase: FindOneBookUseCase,
    private readonly updateBookUseCase: UpdateBookUseCase,
    private readonly removeBookUseCase: RemoveBookUseCase,
  ) {}

  @UseGuards(AuthGuard)
  @Post()
  @HttpCode(HttpStatus.CREATED)
  create(@Body() dto: CreateBookDto) {
    return this.createBookUseCase.execute(dto);
  }

  @Get()
  findAll(@Query() query: FindBooksQueryDto) {
    return this.findBooksUseCase.execute(query);
  }

  @Get(':id')
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.findOneBookUseCase.execute(id);
  }

  @UseGuards(AuthGuard)
  @Patch(':id')
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateBookDto,
  ) {
    return this.updateBookUseCase.execute(id, dto);
  }

  @UseGuards(AuthGuard)
  @Delete(':id')
  @HttpCode(HttpStatus.OK)
  remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.removeBookUseCase.execute(id);
  }
}
