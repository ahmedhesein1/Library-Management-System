import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { IBorrowerRepository } from '../../domain/repositories/borrower.repository.interface';
import { Borrower } from '../../domain/entities/borrower.entity';

@Injectable()
export class FindOneBorrowerUseCase {
  constructor(
    @Inject(IBorrowerRepository)
    private readonly borrowerRepository: IBorrowerRepository,
  ) {}

  async execute(id: string): Promise<Borrower> {
    const borrower = await this.borrowerRepository.findOne(id);
    if (!borrower) {
      throw new NotFoundException(`Borrower with id "${id}" not found`);
    }
    return borrower;
  }
}
