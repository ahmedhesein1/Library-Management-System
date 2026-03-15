import { Inject, Injectable } from '@nestjs/common';
import { IBorrowingRepository } from '../../../borrowing/domain/repositories/borrowing.repository.interface';
import { ReportFormatter } from '../services/report-formatter.service';

@Injectable()
export class ExportOverdueUseCase {
  constructor(
    @Inject(IBorrowingRepository)
    private readonly borrowingRepository: IBorrowingRepository,
    private readonly reportFormatter: ReportFormatter,
  ) {}

  async execute(startDate?: Date, endDate?: Date, format: 'csv' | 'xlsx' = 'csv'): Promise<string | Buffer> {
    const range = (startDate && endDate) 
      ? { start: startDate, end: endDate } 
      : this.getLastMonthRange();

    const records = await this.borrowingRepository.findFiltered({
      startDate: range.start,
      endDate: range.end,
      overdueOnly: true,
    });
    
    const data = this.reportFormatter.formatRecords(records, true);

    if (format === 'xlsx') {
      return this.reportFormatter.toXlsx(data);
    }
    return this.reportFormatter.toCsv(data);
  }

  private getLastMonthRange() {
    const now = new Date();
    const start = new Date(now.getFullYear(), now.getMonth() - 1, 1);
    const end = new Date(now.getFullYear(), now.getMonth(), 0, 23, 59, 59);
    return { start, end };
  }
}
