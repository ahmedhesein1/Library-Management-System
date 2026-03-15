import { Module } from '@nestjs/common';
import { ReportsController } from './infrastructure/presentation/reports.controller';
import { ExportBorrowingsUseCase } from './application/use-cases/export-borrowings.use-case';
import { ExportOverdueUseCase } from './application/use-cases/export-overdue.use-case';
import { ReportFormatter } from './application/services/report-formatter.service';
import { BorrowingModule } from '../borrowing/borrowing.module';
import { AuthModule } from '../../infrastructure/auth/auth.module';

@Module({
  imports: [BorrowingModule, AuthModule],
  controllers: [ReportsController],
  providers: [ExportBorrowingsUseCase, ExportOverdueUseCase, ReportFormatter],
})
export class ReportsModule {}
