import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BooksController } from './infrastructure/presentation/books.controller';
import { TypeOrmBookRepository } from './infrastructure/persistence/typeorm-book.repository';
import { BookOrmEntity } from './infrastructure/persistence/book.orm-entity';
import { IBookRepository } from './domain/repositories/book.repository.interface';
import { FindBooksUseCase } from './application/use-cases/find-books.use-case';
import { FindOneBookUseCase } from './application/use-cases/find-one-book.use-case';
import { CreateBookUseCase } from './application/use-cases/create-book.use-case';
import { UpdateBookUseCase } from './application/use-cases/update-book.use-case';
import { RemoveBookUseCase } from './application/use-cases/remove-book.use-case';
import { AuthModule } from '../../infrastructure/auth/auth.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([BookOrmEntity]),
    AuthModule,
  ],
  controllers: [BooksController],
  providers: [
    FindBooksUseCase,
    FindOneBookUseCase,
    CreateBookUseCase,
    UpdateBookUseCase,
    RemoveBookUseCase,
    {
      provide: IBookRepository,
      useClass: TypeOrmBookRepository,
    },
  ],
  exports: [IBookRepository],
})
export class BooksModule {}
