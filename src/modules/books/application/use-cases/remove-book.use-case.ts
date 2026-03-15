import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { IBookRepository } from '../../domain/repositories/book.repository.interface';

@Injectable()
export class RemoveBookUseCase {
  constructor(
    @Inject(IBookRepository)
    private readonly bookRepository: IBookRepository,
  ) {}

  async execute(id: string): Promise<void> {
    const book = await this.bookRepository.findOne(id);
    if (!book) {
      throw new NotFoundException(`Book with id "${id}" not found`);
    }
    await this.bookRepository.remove(id);
  }
}
