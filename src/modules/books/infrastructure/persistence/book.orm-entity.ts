import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  Index,
  OneToMany,
  Unique,
} from 'typeorm';
import { BorrowingRecordOrmEntity } from 'src/modules/borrowing/infrastructure/persistence/borrowing-record.orm-entity';

@Entity('books')
@Unique(['title', 'author'])
export class BookOrmEntity {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Index()
  @Column({ type: 'varchar', length: 255 })
  title!: string;

  @Index()
  @Column({ type: 'varchar', length: 255 })
  author!: string;

  @Index({ unique: true })
  @Column({ type: 'varchar', length: 20, unique: true })
  isbn!: string;

  @Column({ type: 'int', default: 0 })
  available_quantity!: number;

  @Column({ type: 'varchar', length: 100 })
  shelf_location!: string;

  @OneToMany(() => BorrowingRecordOrmEntity, (record) => record.book)
  borrowing_records!: BorrowingRecordOrmEntity[];

  @CreateDateColumn()
  created_at!: Date;

  @UpdateDateColumn()
  updated_at!: Date;
}
