import { Inject, Injectable } from '@nestjs/common';
import { IBorrowerRepository } from '../../domain/repositories/borrower.repository.interface';
import { Borrower } from '../../domain/entities/borrower.entity';
import { FindBorrowersQueryDto } from '../dtos/find-borrowers-query.dto';
import { PaginatedResult } from '../../../shared/domain/interfaces/pagination.interface';

@Injectable()
export class FindBorrowersUseCase {
  constructor(
    @Inject(IBorrowerRepository)
    private readonly borrowerRepository: IBorrowerRepository,
  ) {}

  async execute(query: FindBorrowersQueryDto): Promise<PaginatedResult<Borrower>> {
    const { page, limit, ...filters } = query;
    return this.borrowerRepository.findAll(filters, { page, limit });
  }
}
