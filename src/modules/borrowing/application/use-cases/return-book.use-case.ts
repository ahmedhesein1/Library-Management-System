import { Inject, Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { DataSource } from 'typeorm';
import { IBookRepository } from '../../../books/domain/repositories/book.repository.interface';
import { BorrowingStatus } from '../../domain/entities/borrowing-record.interface';
import { BorrowingRecordOrmEntity } from '../../infrastructure/persistence/borrowing-record.orm-entity';
import { ReturnBookDto } from '../dtos/return-book.dto';

@Injectable()
export class ReturnBookUseCase {
  constructor(
    @Inject(IBookRepository)
    private readonly bookRepository: IBookRepository,
    private readonly dataSource: DataSource,
  ) {}

  async execute(dto: ReturnBookDto): Promise<void> {
    const { book_id, borrower_id } = dto;

    await this.dataSource.transaction(async (manager) => {
      const recordEntity = await manager.findOne(BorrowingRecordOrmEntity, {
        where: {
          book: { id: book_id },
          borrower: { id: borrower_id },
          status: BorrowingStatus.ACTIVE,
        },
        lock: { mode: 'pessimistic_write' },
        relations: ['book'],
      });

      if (!recordEntity) {
        throw new NotFoundException('No active borrowing record found');
      }

      recordEntity.status = BorrowingStatus.RETURNED;
      recordEntity.return_date = new Date();
      await manager.save(recordEntity);

      const book = recordEntity.book;
      book.available_quantity += 1;
      await manager.save(book);
    });
  }
}
