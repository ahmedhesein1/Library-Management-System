import { IBook } from './book.interface';

export class Book implements IBook {
  id!: string;
  title!: string;
  author!: string;
  isbn!: string;
  available_quantity!: number;
  shelf_location!: string;
  created_at!: Date;
  updated_at!: Date;
}
