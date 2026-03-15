import { Inject, Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { IBookRepository } from '../../domain/repositories/book.repository.interface';
import { Book } from '../../domain/entities/book.entity';
import { UpdateBookDto } from '../dtos/update-book.dto';

@Injectable()
export class UpdateBookUseCase {
  constructor(
    @Inject(IBookRepository)
    private readonly bookRepository: IBookRepository,
  ) {}

  async execute(id: string, dto: UpdateBookDto): Promise<Book> {
    const book = await this.bookRepository.findOne(id);
    if (!book) {
      throw new NotFoundException(`Book with id "${id}" not found`);
    }

    if (dto.isbn && dto.isbn !== book.isbn) {
      const conflict = await this.bookRepository.findByIsbn(dto.isbn);
      if (conflict) {
        throw new ConflictException(`A book with ISBN "${dto.isbn}" already exists`);
      }
    }

    return this.bookRepository.update(id, dto);
  }
}
