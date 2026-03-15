import {
  Inject,
  Injectable,
  BadRequestException,
  NotFoundException,
} from '@nestjs/common';
import { DataSource } from 'typeorm';
import { IBorrowingRepository } from '../../domain/repositories/borrowing.repository.interface';
import { IBorrowerRepository } from '../../../borrowers/domain/repositories/borrower.repository.interface';
import { BorrowingRecord } from '../../domain/entities/borrowing-record.entity';
import { BorrowingStatus } from '../../domain/entities/borrowing-record.interface';
import { CheckoutBookDto } from '../dtos/checkout-book.dto';
import { BookOrmEntity } from '../../../books/infrastructure/persistence/book.orm-entity';
import { BorrowingRecordOrmEntity } from '../../infrastructure/persistence/borrowing-record.orm-entity';

@Injectable()
export class CheckoutBookUseCase {
  constructor(
    @Inject(IBorrowingRepository)
    private readonly borrowingRepository: IBorrowingRepository,
    @Inject(IBorrowerRepository)
    private readonly borrowerRepository: IBorrowerRepository,
    private readonly dataSource: DataSource,
  ) {}

  async execute(dto: CheckoutBookDto): Promise<BorrowingRecord> {
    const { book_id, borrower_id } = dto;

    const borrower = await this.borrowerRepository.findOne(borrower_id);
    if (!borrower) {
      throw new NotFoundException(`Borrower with id "${borrower_id}" not found`);
    }

    const activeBorrow = await this.borrowingRepository.findActiveByBorrowerAndBook(borrower_id, book_id);
    if (activeBorrow) {
      throw new BadRequestException('You already have an active borrowing record for this book');
    }

    return await this.dataSource.transaction(async (manager) => {
      const bookEntity = await manager.findOne(BookOrmEntity, {
        where: { id: book_id },
        lock: { mode: 'pessimistic_write' },
      });

      if (!bookEntity) {
        throw new NotFoundException(`Book with id "${book_id}" not found`);
      }

      if (bookEntity.available_quantity <= 0) {
        throw new BadRequestException('Book is currently out of stock');
      }

      bookEntity.available_quantity -= 1;
      await manager.save(bookEntity);

      const recordEntity = manager.create(BorrowingRecordOrmEntity, {
        book: { id: book_id } as any,
        borrower: { id: borrower_id } as any,
        checkout_date: new Date(),
        due_date: new Date(),
        status: BorrowingStatus.ACTIVE,
      });
      recordEntity.due_date.setDate(recordEntity.checkout_date.getDate() + 14);

      const savedRecord = await manager.save(recordEntity);

      const record = new BorrowingRecord();
      record.id = savedRecord.id;
      record.book_id = book_id;
      record.borrower_id = borrower_id;
      record.checkout_date = savedRecord.checkout_date;
      record.due_date = savedRecord.due_date;
      record.status = savedRecord.status;
      record.created_at = savedRecord.created_at;
      record.updated_at = savedRecord.updated_at;

      return record;
    });
  }
}
