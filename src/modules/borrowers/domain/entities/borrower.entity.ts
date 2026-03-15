import { IBorrower } from './borrower.interface';

export class Borrower implements IBorrower {
  id!: string;
  name!: string;
  email!: string;
  password?: string;
  registered_date!: Date;
  created_at!: Date;
  updated_at!: Date;
}
