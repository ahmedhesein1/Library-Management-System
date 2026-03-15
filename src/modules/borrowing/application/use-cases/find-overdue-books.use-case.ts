import { Inject, Injectable } from '@nestjs/common';
import { IBorrowingRepository } from '../../domain/repositories/borrowing.repository.interface';
import { BorrowingRecord } from '../../domain/entities/borrowing-record.entity';

@Injectable()
export class FindOverdueBooksUseCase {
  constructor(
    @Inject(IBorrowingRepository)
    private readonly borrowingRepository: IBorrowingRepository,
  ) {}

  async execute(): Promise<BorrowingRecord[]> {
    return this.borrowingRepository.findFiltered({
      overdueOnly: true,
    });
  }
}
