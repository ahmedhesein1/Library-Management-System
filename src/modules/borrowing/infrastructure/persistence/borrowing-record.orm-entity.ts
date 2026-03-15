import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
  Index,
} from 'typeorm';
import { BookOrmEntity } from '../../../books/infrastructure/persistence/book.orm-entity';
import { BorrowerOrmEntity } from '../../../borrowers/infrastructure/persistence/borrower.orm-entity';
import { BorrowingStatus } from '../../domain/entities/borrowing-record.interface';

@Entity('borrowing_records')
export class BorrowingRecordOrmEntity {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Index()
  @ManyToOne(() => BookOrmEntity, (book) => book.borrowing_records, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'book_id' })
  book!: BookOrmEntity;

  @Index()
  @ManyToOne(() => BorrowerOrmEntity, (borrower) => borrower.borrowing_records, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'borrower_id' })
  borrower!: BorrowerOrmEntity;

  @Column({ type: 'timestamp' })
  checkout_date!: Date;

  @Column({ type: 'timestamp' })
  due_date!: Date;

  @Column({ type: 'timestamp', nullable: true })
  return_date?: Date;

  @Index()
  @Column({
    type: 'enum',
    enum: BorrowingStatus,
    default: BorrowingStatus.ACTIVE,
  })
  status!: BorrowingStatus;

  @CreateDateColumn()
  created_at!: Date;

  @UpdateDateColumn()
  updated_at!: Date;
}
