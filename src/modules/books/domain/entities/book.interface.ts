export interface IBook {
  id: string;
  title: string;
  author: string;
  isbn: string;
  available_quantity: number;
  shelf_location: string;
  created_at: Date;
  updated_at: Date;
}
