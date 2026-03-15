import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, ILike } from 'typeorm';
import { IBookRepository } from '../../domain/repositories/book.repository.interface';
import { Book } from '../../domain/entities/book.entity';
import { BookOrmEntity } from './book.orm-entity';

import { IPaginationOptions, PaginatedResult } from '../../../shared/domain/interfaces/pagination.interface';

@Injectable()
export class TypeOrmBookRepository implements IBookRepository {
  constructor(
    @InjectRepository(BookOrmEntity)
    private readonly repository: Repository<BookOrmEntity>,
  ) {}

  async create(book: Book): Promise<Book> {
    const ormEntity = this.repository.create(book);
    const saved = await this.repository.save(ormEntity);
    return this.mapToDomain(saved);
  }

  async findAll(
    query?: { title?: string; author?: string; isbn?: string },
    options?: IPaginationOptions
  ): Promise<PaginatedResult<Book>> {
    const page = options?.page || 1;
    const limit = options?.limit || 10;
    const skip = (page - 1) * limit;

    const where: any = {};
    if (query?.title) where.title = ILike(`%${query.title}%`);
    if (query?.author) where.author = ILike(`%${query.author}%`);
    if (query?.isbn) where.isbn = ILike(`%${query.isbn}%`);

    const [results, total] = await this.repository.findAndCount({
      where,
      order: { created_at: 'DESC' },
      take: limit,
      skip,
    });

    return {
      data: results.map(this.mapToDomain),
      total,
      page,
      limit,
    };
  }

  async findOne(id: string): Promise<Book | null> {
    const result = await this.repository.findOneBy({ id });
    return result ? this.mapToDomain(result) : null;
  }

  async findByIsbn(isbn: string): Promise<Book | null> {
    const result = await this.repository.findOneBy({ isbn });
    return result ? this.mapToDomain(result) : null;
  }

  async update(id: string, book: Partial<Book>): Promise<Book> {
    await this.repository.update(id, book);
    const updated = await this.repository.findOneBy({ id });
    if (!updated) throw new Error('Update failed, book not found');
    return this.mapToDomain(updated);
  }

  async remove(id: string): Promise<void> {
    await this.repository.delete(id);
  }

  private mapToDomain(ormEntity: BookOrmEntity): Book {
    const book = new Book();
    book.id = ormEntity.id;
    book.title = ormEntity.title;
    book.author = ormEntity.author;
    book.isbn = ormEntity.isbn;
    book.available_quantity = ormEntity.available_quantity;
    book.shelf_location = ormEntity.shelf_location;
    book.created_at = ormEntity.created_at;
    book.updated_at = ormEntity.updated_at;
    return book;
  }
}
