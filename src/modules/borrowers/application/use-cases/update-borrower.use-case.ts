import { Inject, Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { IBorrowerRepository } from '../../domain/repositories/borrower.repository.interface';
import { Borrower } from '../../domain/entities/borrower.entity';
import { UpdateBorrowerDto } from '../dtos/update-borrower.dto';

@Injectable()
export class UpdateBorrowerUseCase {
  constructor(
    @Inject(IBorrowerRepository)
    private readonly borrowerRepository: IBorrowerRepository,
  ) {}

  async execute(id: string, dto: UpdateBorrowerDto): Promise<Borrower> {
    const borrower = await this.borrowerRepository.findOne(id);
    if (!borrower) {
      throw new NotFoundException(`Borrower with id "${id}" not found`);
    }

    if (dto.email && dto.email !== borrower.email) {
      const conflict = await this.borrowerRepository.findByEmail(dto.email);
      if (conflict) {
        throw new ConflictException(`A borrower with email "${dto.email}" already exists`);
      }
    }

    const updates: any = { ...dto };
    if (dto.password) {
      updates.password = await bcrypt.hash(dto.password, 10);
    }

    return this.borrowerRepository.update(id, updates);
  }
}
