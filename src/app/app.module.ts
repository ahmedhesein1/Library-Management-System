import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ThrottlerModule } from '@nestjs/throttler';
import { BooksModule } from '../modules/books/books.module';
import { BorrowersModule } from '../modules/borrowers/borrowers.module';
import { BorrowingModule } from '../modules/borrowing/borrowing.module';
import { ReportsModule } from '../modules/reports/reports.module';
import { AuthModule } from '../infrastructure/auth/auth.module';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { BookOrmEntity } from '../modules/books/infrastructure/persistence/book.orm-entity';
import { BorrowerOrmEntity } from '../modules/borrowers/infrastructure/persistence/borrower.orm-entity';
import { BorrowingRecordOrmEntity } from '../modules/borrowing/infrastructure/persistence/borrowing-record.orm-entity';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),

    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        type: 'postgres',
        host: config.getOrThrow<string>('DB_HOST'),
        port: config.getOrThrow<number>('DB_PORT', 5432),
        username: config.getOrThrow<string>('DB_USERNAME'),
        password: config.getOrThrow<string>('DB_PASSWORD'),
        database: config.getOrThrow<string>('DB_NAME', 'library_db'),
        entities: [BookOrmEntity, BorrowerOrmEntity, BorrowingRecordOrmEntity],
        synchronize: true,
      }),
    }),

    ThrottlerModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => [
        {
          ttl: config.get<number>('THROTTLE_TTL', 60000),
          limit: config.get<number>('THROTTLE_LIMIT', 10),
        },
      ],
    }),

    AuthModule,

    BooksModule,
    BorrowersModule,
    BorrowingModule,
    ReportsModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
