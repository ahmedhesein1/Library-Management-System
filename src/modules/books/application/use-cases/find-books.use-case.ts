import { Inject, Injectable } from '@nestjs/common';
import { IBookRepository } from '../../domain/repositories/book.repository.interface';
import { Book } from '../../domain/entities/book.entity';
import { FindBooksQueryDto } from '../dtos/find-books-query.dto';
import { PaginatedResult } from '../../../shared/domain/interfaces/pagination.interface';

@Injectable()
export class FindBooksUseCase {
  constructor(
    @Inject(IBookRepository)
    private readonly bookRepository: IBookRepository,
  ) {}

  async execute(query: FindBooksQueryDto): Promise<PaginatedResult<Book>> {
    const { page, limit, ...filters } = query;
    return this.bookRepository.findAll(filters, { page, limit });
  }
}
