import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, ILike } from 'typeorm';
import { IBorrowerRepository } from '../../domain/repositories/borrower.repository.interface';
import { Borrower } from '../../domain/entities/borrower.entity';
import { BorrowerOrmEntity } from './borrower.orm-entity';
import { IPaginationOptions, PaginatedResult } from '../../../shared/domain/interfaces/pagination.interface';

@Injectable()
export class TypeOrmBorrowerRepository implements IBorrowerRepository {
  constructor(
    @InjectRepository(BorrowerOrmEntity)
    private readonly repository: Repository<BorrowerOrmEntity>,
  ) {}

  async create(borrower: Borrower): Promise<Borrower> {
    const ormEntity = this.repository.create({
        ...borrower,
    });
    const saved = await this.repository.save(ormEntity);
    return this.mapToDomain(saved);
  }

  async findAll(
    query?: { name?: string; email?: string },
    options?: IPaginationOptions
  ): Promise<PaginatedResult<Borrower>> {
    const page = options?.page || 1;
    const limit = options?.limit || 10;
    const skip = (page - 1) * limit;

    const where: any = {};
    if (query?.name) where.name = ILike(`%${query.name}%`);
    if (query?.email) where.email = ILike(`%${query.email}%`);

    const [results, total] = await this.repository.findAndCount({
      where,
      order: { created_at: 'DESC' },
      take: limit,
      skip,
    });

    return {
      data: results.map(this.mapToDomain),
      total,
      page,
      limit,
    };
  }

  async findOne(id: string): Promise<Borrower | null> {
    const result = await this.repository.findOneBy({ id });
    return result ? this.mapToDomain(result) : null;
  }

  async findByEmail(email: string): Promise<Borrower | null> {
    const result = await this.repository.findOneBy({ email });
    return result ? this.mapToDomain(result) : null;
  }

  async update(id: string, borrower: Partial<Borrower>): Promise<Borrower> {
    await this.repository.update(id, borrower);
    const updated = await this.repository.findOneBy({ id });
    if (!updated) throw new Error('Update failed, borrower not found');
    return this.mapToDomain(updated);
  }

  async remove(id: string): Promise<void> {
    await this.repository.delete(id);
  }

  private mapToDomain(ormEntity: BorrowerOrmEntity): Borrower {
    const borrower = new Borrower();
    borrower.id = ormEntity.id;
    borrower.name = ormEntity.name;
    borrower.email = ormEntity.email;
    borrower.password = ormEntity.password;
    borrower.registered_date = ormEntity.registered_date;
    borrower.created_at = ormEntity.created_at;
    borrower.updated_at = ormEntity.updated_at;
    return borrower;
  }
}
