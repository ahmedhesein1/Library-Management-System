import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, LessThan, IsNull, Between } from 'typeorm';
import { IBorrowingRepository } from '../../domain/repositories/borrowing.repository.interface';
import { BorrowingRecord } from '../../domain/entities/borrowing-record.entity';
import { BorrowingStatus } from '../../domain/entities/borrowing-record.interface';
import { BorrowingRecordOrmEntity } from './borrowing-record.orm-entity';

@Injectable()
export class TypeOrmBorrowingRepository implements IBorrowingRepository {
  constructor(
    @InjectRepository(BorrowingRecordOrmEntity)
    private readonly repository: Repository<BorrowingRecordOrmEntity>,
  ) {}

  async create(record: BorrowingRecord): Promise<BorrowingRecord> {
    const ormEntity = this.repository.create({
      book: { id: record.book_id } as any,
      borrower: { id: record.borrower_id } as any,
      checkout_date: record.checkout_date,
      due_date: record.due_date,
      status: record.status,
    });
    const saved = await this.repository.save(ormEntity);
    return this.mapToDomain(saved);
  }

  async findOne(id: string): Promise<BorrowingRecord | null> {
    const result = await this.repository.findOne({
      where: { id },
      relations: ['book', 'borrower'],
    });
    return result ? this.mapToDomain(result) : null;
  }

  async findActiveByBorrowerAndBook(borrowerId: string, bookId: string): Promise<BorrowingRecord | null> {
    const result = await this.repository.findOne({
      where: {
        borrower: { id: borrowerId },
        book: { id: bookId },
        status: BorrowingStatus.ACTIVE,
      },
      relations: ['book', 'borrower'],
    });
    return result ? this.mapToDomain(result) : null;
  }

  async findActiveByBorrower(borrowerId: string): Promise<BorrowingRecord[]> {
    const results = await this.repository.find({
      where: {
        borrower: { id: borrowerId },
        status: BorrowingStatus.ACTIVE,
      },
      relations: ['book'],
    });
    return results.map(this.mapToDomain);
  }

  async findAll(): Promise<BorrowingRecord[]> {
    const results = await this.repository.find({
      relations: ['book', 'borrower'],
      order: { checkout_date: 'DESC' },
    });
    return results.map(this.mapToDomain);
  }

  async findFiltered(filters: {
    startDate?: Date;
    endDate?: Date;
    status?: BorrowingStatus;
    overdueOnly?: boolean;
  }): Promise<BorrowingRecord[]> {
    const where: any = {};

    if (filters.startDate && filters.endDate) {
      where.checkout_date = Between(filters.startDate, filters.endDate);
    } else if (filters.startDate) {
      where.checkout_date = Between(filters.startDate, new Date());
    }

    if (filters.status) {
      where.status = filters.status;
    }

    if (filters.overdueOnly) {
      where.status = BorrowingStatus.ACTIVE;
      where.due_date = LessThan(new Date());
      where.return_date = IsNull();
    }

    const results = await this.repository.find({
      where,
      relations: ['book', 'borrower'],
      order: { checkout_date: 'DESC' },
    });

    return results.map(this.mapToDomain);
  }

  async update(id: string, record: Partial<BorrowingRecord>): Promise<BorrowingRecord> {
    await this.repository.update(id, record as any);
    const updated = await this.repository.findOne({
        where: { id },
        relations: ['book', 'borrower'],
    });
    if (!updated) throw new Error('Update failed, record not found');
    return this.mapToDomain(updated);
  }

  private mapToDomain(ormEntity: BorrowingRecordOrmEntity): BorrowingRecord {
    const record = new BorrowingRecord();
    record.id = ormEntity.id;
    record.book_id = ormEntity.book?.id;
    record.borrower_id = ormEntity.borrower?.id;
    record.checkout_date = ormEntity.checkout_date;
    record.due_date = ormEntity.due_date;
    record.return_date = ormEntity.return_date;
    record.status = ormEntity.status;
    record.created_at = ormEntity.created_at;
    record.updated_at = ormEntity.updated_at;
    
    if (ormEntity.book) {
      record.book = {
        id: ormEntity.book.id,
        title: ormEntity.book.title,
        author: ormEntity.book.author,
        isbn: ormEntity.book.isbn,
      } as any;
    }

    if (ormEntity.borrower) {
      record.borrower = {
        id: ormEntity.borrower.id,
        name: ormEntity.borrower.name,
        email: ormEntity.borrower.email,
        registered_date: ormEntity.borrower.registered_date,
      } as any;
    }
    return record;
  }
}
