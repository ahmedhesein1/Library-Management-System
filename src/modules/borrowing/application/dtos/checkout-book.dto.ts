import { IsUUID, IsNotEmpty } from 'class-validator';

export class CheckoutBookDto {
  @IsUUID()
  @IsNotEmpty()
  book_id!: string;

  @IsUUID()
  @IsNotEmpty()
  borrower_id!: string;
}
