import { Borrower } from '../entities/borrower.entity';
import { IPaginationOptions, PaginatedResult } from '../../../shared/domain/interfaces/pagination.interface';

export interface IBorrowerRepository {
  create(borrower: Borrower): Promise<Borrower>;
  findAll(
    query?: { name?: string; email?: string },
    options?: IPaginationOptions
  ): Promise<PaginatedResult<Borrower>>;
  findOne(id: string): Promise<Borrower | null>;
  findByEmail(email: string): Promise<Borrower | null>;
  update(id: string, borrower: Partial<Borrower>): Promise<Borrower>;
  remove(id: string): Promise<void>;
}

export const IBorrowerRepository = Symbol('IBorrowerRepository');
