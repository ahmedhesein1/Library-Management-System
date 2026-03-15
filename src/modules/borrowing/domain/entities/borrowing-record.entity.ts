import { IBook } from '../../../books/domain/entities/book.interface';
import { IBorrower } from '../../../borrowers/domain/entities/borrower.interface';
import { IBorrowingRecord, BorrowingStatus } from './borrowing-record.interface';

export class BorrowingRecord implements IBorrowingRecord {
  id!: string;
  book_id!: string;
  borrower_id!: string;
  checkout_date!: Date;
  due_date!: Date;
  return_date?: Date;
  status!: BorrowingStatus;
  created_at!: Date;
  updated_at!: Date;
  book?: IBook;
  borrower?: IBorrower;
}
