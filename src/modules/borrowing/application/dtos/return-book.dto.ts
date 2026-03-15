import { IsUUID, IsNotEmpty } from 'class-validator';

export class ReturnBookDto {
  @IsUUID()
  @IsNotEmpty()
  book_id!: string;

  @IsUUID()
  @IsNotEmpty()
  borrower_id!: string;
}
