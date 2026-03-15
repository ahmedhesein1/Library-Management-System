import { Book } from '../entities/book.entity';
import { IPaginationOptions, PaginatedResult } from '../../../shared/domain/interfaces/pagination.interface';

export interface IBookRepository {
  create(book: Book): Promise<Book>;
  findAll(
    query?: { title?: string; author?: string; isbn?: string },
    options?: IPaginationOptions
  ): Promise<PaginatedResult<Book>>;
  findOne(id: string): Promise<Book | null>;
  findByIsbn(isbn: string): Promise<Book | null>;
  update(id: string, book: Partial<Book>): Promise<Book>;
  remove(id: string): Promise<void>;
}

export const IBookRepository = Symbol('IBookRepository');
