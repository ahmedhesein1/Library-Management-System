import { Inject, Injectable } from '@nestjs/common';
import { IBorrowingRepository } from '../../domain/repositories/borrowing.repository.interface';
import { BorrowingRecord } from '../../domain/entities/borrowing-record.entity';

@Injectable()
export class FindActiveBorrowsUseCase {
  constructor(
    @Inject(IBorrowingRepository)
    private readonly borrowingRepository: IBorrowingRepository,
  ) {}

  async execute(borrowerId: string): Promise<BorrowingRecord[]> {
    return this.borrowingRepository.findActiveByBorrower(borrowerId);
  }
}
