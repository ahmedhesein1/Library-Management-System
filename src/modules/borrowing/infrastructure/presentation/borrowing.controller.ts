import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  UseGuards,
  ParseUUIDPipe,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { CheckoutBookDto } from '../../application/dtos/checkout-book.dto';
import { ReturnBookDto } from '../../application/dtos/return-book.dto';
import { CheckoutBookUseCase } from '../../application/use-cases/checkout-book.use-case';
import { ReturnBookUseCase } from '../../application/use-cases/return-book.use-case';
import { FindActiveBorrowsUseCase } from '../../application/use-cases/find-active-borrows.use-case';
import { FindOverdueBooksUseCase } from '../../application/use-cases/find-overdue-books.use-case';
import { AuthGuard } from '../../../../infrastructure/auth/auth.guard';
import { Throttle } from '@nestjs/throttler';

@Controller('borrowings')
@UseGuards(AuthGuard)
export class BorrowingController {
  constructor(
    private readonly checkoutBookUseCase: CheckoutBookUseCase,
    private readonly returnBookUseCase: ReturnBookUseCase,
    private readonly findActiveBorrowsUseCase: FindActiveBorrowsUseCase,
    private readonly findOverdueBooksUseCase: FindOverdueBooksUseCase,
  ) {}

  @Throttle({ default: { limit: 5, ttl: 60000 } })
  @Post('checkout')
  @HttpCode(HttpStatus.CREATED)
  checkout(@Body() dto: CheckoutBookDto) {
    return this.checkoutBookUseCase.execute(dto);
  }

  @Throttle({ default: { limit: 5, ttl: 60000 } })
  @Post('return')
  @HttpCode(HttpStatus.OK)
  returnBook(@Body() dto: ReturnBookDto) {
    return this.returnBookUseCase.execute(dto);
  }

  @Get('active/:borrowerId')
  findActive(@Param('borrowerId', ParseUUIDPipe) borrowerId: string) {
    return this.findActiveBorrowsUseCase.execute(borrowerId);
  }

  @Get('overdue')
  findOverdue() {
    return this.findOverdueBooksUseCase.execute();
  }
}
