export interface IBorrower {
  id: string;
  name: string;
  email: string;
  password?: string;
  registered_date: Date;
  created_at: Date;
  updated_at: Date;
}
