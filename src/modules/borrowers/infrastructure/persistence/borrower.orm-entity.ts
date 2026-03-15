import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToMany,
  Index,
} from 'typeorm';
import { BorrowingRecordOrmEntity } from 'src/modules/borrowing/infrastructure/persistence/borrowing-record.orm-entity';

@Entity('borrowers')
export class BorrowerOrmEntity {
  @PrimaryGeneratedColumn('uuid')
  id!: string;
  
  @Index()
  @Column({ type: 'varchar', length: 255 })
  name!: string;

  @Column({ type: 'varchar', length: 255, unique: true })
  email!: string;

  @Column({ type: 'varchar', length: 255 })
  password!: string;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  registered_date!: Date;

  @OneToMany(() => BorrowingRecordOrmEntity, (record) => record.borrower)
  borrowing_records!: BorrowingRecordOrmEntity[];

  @CreateDateColumn()
  created_at!: Date;

  @UpdateDateColumn()
  updated_at!: Date;
}
