import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BorrowersController } from './infrastructure/presentation/borrowers.controller';
import { TypeOrmBorrowerRepository } from './infrastructure/persistence/typeorm-borrower.repository';
import { BorrowerOrmEntity } from './infrastructure/persistence/borrower.orm-entity';
import { IBorrowerRepository } from './domain/repositories/borrower.repository.interface';
import { RegisterBorrowerUseCase } from './application/use-cases/register-borrower.use-case';
import { FindBorrowersUseCase } from './application/use-cases/find-borrowers.use-case';
import { FindOneBorrowerUseCase } from './application/use-cases/find-one-borrower.use-case';
import { UpdateBorrowerUseCase } from './application/use-cases/update-borrower.use-case';
import { RemoveBorrowerUseCase } from './application/use-cases/remove-borrower.use-case';
import { AuthModule } from '../../infrastructure/auth/auth.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([BorrowerOrmEntity]),
    AuthModule,
  ],
  controllers: [BorrowersController],
  providers: [
    RegisterBorrowerUseCase,
    FindBorrowersUseCase,
    FindOneBorrowerUseCase,
    UpdateBorrowerUseCase,
    RemoveBorrowerUseCase,
    {
      provide: IBorrowerRepository,
      useClass: TypeOrmBorrowerRepository,
    },
  ],
  exports: [IBorrowerRepository],
})
export class BorrowersModule {}
