import {
  IsString,
  IsNotEmpty,
  IsInt,
  Min,
  IsISBN,
  MaxLength,
} from 'class-validator';

export class CreateBookDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  title!: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  author!: string;

  @IsISBN()
  @IsNotEmpty()
  isbn!: string;

  @IsInt()
  @Min(0)
  available_quantity!: number;

  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  shelf_location!: string;
}
