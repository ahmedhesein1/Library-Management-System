import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Body,
  Param,
  Query,
  UseGuards,
  ParseUUIDPipe,
  HttpCode,
  HttpStatus,
  UseInterceptors,
  ClassSerializerInterceptor,
} from '@nestjs/common';
import { CreateBorrowerDto } from '../../application/dtos/create-borrower.dto';
import { UpdateBorrowerDto } from '../../application/dtos/update-borrower.dto';
import { RegisterBorrowerUseCase } from '../../application/use-cases/register-borrower.use-case';
import { FindBorrowersUseCase } from '../../application/use-cases/find-borrowers.use-case';
import { FindOneBorrowerUseCase } from '../../application/use-cases/find-one-borrower.use-case';
import { UpdateBorrowerUseCase } from '../../application/use-cases/update-borrower.use-case';
import { RemoveBorrowerUseCase } from '../../application/use-cases/remove-borrower.use-case';
import { AuthGuard } from '../../../../infrastructure/auth/auth.guard';

import { FindBorrowersQueryDto } from '../../application/dtos/find-borrowers-query.dto';

@Controller('borrowers')
@UseInterceptors(ClassSerializerInterceptor)
export class BorrowersController {
  constructor(
    private readonly registerBorrowerUseCase: RegisterBorrowerUseCase,
    private readonly findBorrowersUseCase: FindBorrowersUseCase,
    private readonly findOneBorrowerUseCase: FindOneBorrowerUseCase,
    private readonly updateBorrowerUseCase: UpdateBorrowerUseCase,
    private readonly removeBorrowerUseCase: RemoveBorrowerUseCase,
  ) {}

  @Post('register')
  @HttpCode(HttpStatus.CREATED)
  register(@Body() dto: CreateBorrowerDto) {
    return this.registerBorrowerUseCase.execute(dto);
  }

  @UseGuards(AuthGuard)
  @Get()
  findAll(@Query() query: FindBorrowersQueryDto) {
    return this.findBorrowersUseCase.execute(query);
  }

  @Get(':id')
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.findOneBorrowerUseCase.execute(id);
  }

  @Patch(':id')
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateBorrowerDto,
  ) {
    return this.updateBorrowerUseCase.execute(id, dto);
  }

  @UseGuards(AuthGuard)
  @Delete(':id')
  @HttpCode(HttpStatus.OK)
  remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.removeBorrowerUseCase.execute(id);
  }
}
