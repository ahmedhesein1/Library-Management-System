import { Controller, Get, Query, Res, UseGuards } from '@nestjs/common';
import type { Response } from 'express';
import { ExportBorrowingsUseCase } from '../../application/use-cases/export-borrowings.use-case';
import { ExportOverdueUseCase } from '../../application/use-cases/export-overdue.use-case';
import { AuthGuard } from '../../../../infrastructure/auth/auth.guard';

@Controller('reports')
@UseGuards(AuthGuard)
export class ReportsController {
  constructor(
    private readonly exportBorrowingsUseCase: ExportBorrowingsUseCase,
    private readonly exportOverdueUseCase: ExportOverdueUseCase,
  ) {}

  @Get('borrowings')
  async exportBorrowings(
    @Res() res: Response,
    @Query('from') from?: string,
    @Query('to') to?: string,
    @Query('format') format: 'csv' | 'xlsx' = 'csv',
  ) {
    const result = await this.exportBorrowingsUseCase.execute(
      from ? new Date(from) : undefined,
      to ? new Date(to) : undefined,
      format,
    );

    const contentType = format === 'xlsx' 
      ? 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' 
      : 'text/csv';
    const extension = format === 'xlsx' ? 'xlsx' : 'csv';

    res.setHeader('Content-Type', contentType);
    res.setHeader('Content-Disposition', `attachment; filename=borrowings.${extension}`);
    return res.send(result);
  }

  @Get('overdue')
  async exportOverdue(
    @Res() res: Response,
    @Query('from') from?: string,
    @Query('to') to?: string,
    @Query('format') format: 'csv' | 'xlsx' = 'csv',
  ) {
    const result = await this.exportOverdueUseCase.execute(
      from ? new Date(from) : undefined,
      to ? new Date(to) : undefined,
      format,
    );

    const contentType = format === 'xlsx' 
      ? 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' 
      : 'text/csv';
    const extension = format === 'xlsx' ? 'xlsx' : 'csv';

    res.setHeader('Content-Type', contentType);
    res.setHeader('Content-Disposition', `attachment; filename=overdue.${extension}`);
    return res.send(result);
  }
}
