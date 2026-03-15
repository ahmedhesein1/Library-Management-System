import { Inject, Injectable, ConflictException } from '@nestjs/common';
import { IBookRepository } from '../../domain/repositories/book.repository.interface';
import { Book } from '../../domain/entities/book.entity';
import { CreateBookDto } from '../dtos/create-book.dto';
import { QueryFailedError } from 'typeorm';

@Injectable()
export class CreateBookUseCase {
  constructor(
    @Inject(IBookRepository)
    private readonly bookRepository: IBookRepository,
  ) {}

  async execute(dto: CreateBookDto): Promise<Book> {
    const book = new Book();
    Object.assign(book, dto);

    try {
      return await this.bookRepository.create(book);
    } catch (error) {
      if (
        error instanceof QueryFailedError &&
        (error as any).driverError?.code === '23505'
      ) {
        throw new ConflictException(
          `A book with the same ISBN or title/author already exists`,
        );
      }
      throw error;
    }
  }
}
