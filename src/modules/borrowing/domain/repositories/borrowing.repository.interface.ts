import { BorrowingRecord } from '../entities/borrowing-record.entity';
import { BorrowingStatus } from '../entities/borrowing-record.interface';

export interface IBorrowingRepository {
  create(record: BorrowingRecord): Promise<BorrowingRecord>;
  findOne(id: string): Promise<BorrowingRecord | null>;
  findActiveByBorrowerAndBook(borrowerId: string, bookId: string): Promise<BorrowingRecord | null>;
  findActiveByBorrower(borrowerId: string): Promise<BorrowingRecord[]>;
  findAll(): Promise<BorrowingRecord[]>;
  findFiltered(filters: { 
    startDate?: Date; 
    endDate?: Date; 
    status?: BorrowingStatus; 
    overdueOnly?: boolean 
  }): Promise<BorrowingRecord[]>;
  update(id: string, record: Partial<BorrowingRecord>): Promise<BorrowingRecord>;
}

export const IBorrowingRepository = Symbol('IBorrowingRepository');
