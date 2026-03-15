import { Inject, Injectable, ConflictException } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { IBorrowerRepository } from '../../domain/repositories/borrower.repository.interface';
import { Borrower } from '../../domain/entities/borrower.entity';
import { CreateBorrowerDto } from '../dtos/create-borrower.dto';

@Injectable()
export class RegisterBorrowerUseCase {
  constructor(
    @Inject(IBorrowerRepository)
    private readonly borrowerRepository: IBorrowerRepository,
  ) {}

  async execute(dto: CreateBorrowerDto): Promise<Borrower> {
    const existing = await this.borrowerRepository.findByEmail(dto.email);
    if (existing) {
      throw new ConflictException(`A borrower with email "${dto.email}" already exists`);
    }

    const borrower = new Borrower();
    Object.assign(borrower, dto);
    
    borrower.password = await bcrypt.hash(dto.password, 10);
    borrower.registered_date = new Date();

    return this.borrowerRepository.create(borrower);
  }
}
