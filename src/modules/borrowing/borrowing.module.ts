import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BorrowingController } from './infrastructure/presentation/borrowing.controller';
import { TypeOrmBorrowingRepository } from './infrastructure/persistence/typeorm-borrowing.repository';
import { BorrowingRecordOrmEntity } from './infrastructure/persistence/borrowing-record.orm-entity';
import { IBorrowingRepository } from './domain/repositories/borrowing.repository.interface';
import { CheckoutBookUseCase } from './application/use-cases/checkout-book.use-case';
import { ReturnBookUseCase } from './application/use-cases/return-book.use-case';
import { FindActiveBorrowsUseCase } from './application/use-cases/find-active-borrows.use-case';
import { FindOverdueBooksUseCase } from './application/use-cases/find-overdue-books.use-case';
import { BooksModule } from '../books/books.module';
import { BorrowersModule } from '../borrowers/borrowers.module';
import { AuthModule } from '../../infrastructure/auth/auth.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([BorrowingRecordOrmEntity]),
    BooksModule,
    BorrowersModule,
    AuthModule,
  ],
  controllers: [BorrowingController],
  providers: [
    CheckoutBookUseCase,
    ReturnBookUseCase,
    FindActiveBorrowsUseCase,
    FindOverdueBooksUseCase,
    {
      provide: IBorrowingRepository,
      useClass: TypeOrmBorrowingRepository,
    },
  ],
  exports: [IBorrowingRepository],
})
export class BorrowingModule {}
