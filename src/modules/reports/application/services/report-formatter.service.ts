import { Injectable } from '@nestjs/common';
import { BorrowingRecord } from '../../../borrowing/domain/entities/borrowing-record.entity';
import { createObjectCsvStringifier } from 'csv-writer';
import * as ExcelJS from 'exceljs';

export interface ReportData {
  id: string;
  book_title: string;
  book_author: string;
  borrower_name: string;
  borrower_email: string;
  checkout_date: string;
  due_date: string;
  return_date: string;
  status: string;
  days_overdue?: number;
}

@Injectable()
export class ReportFormatter {
  formatRecords(records: BorrowingRecord[], overdueOnly: boolean = false): ReportData[] {
    const now = new Date();
    return records.map((record) => {
      const data: ReportData = {
        id: record.id,
        book_title: record.book?.title || 'N/A',
        book_author: record.book?.author || 'N/A',
        borrower_name: record.borrower?.name || 'N/A',
        borrower_email: record.borrower?.email || 'N/A',
        checkout_date: this.formatDate(record.checkout_date),
        due_date: this.formatDate(record.due_date),
        return_date: record.return_date ? this.formatDate(record.return_date) : 'N/A',
        status: record.status,
      };

      if (overdueOnly && record.due_date < now && !record.return_date) {
        const diffTime = Math.abs(now.getTime() - record.due_date.getTime());
        data.days_overdue = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      }

      return data;
    });
  }

  async toCsv(data: ReportData[]): Promise<string> {
    const csvStringifier = createObjectCsvStringifier({
      header: this.getHeaders(!!data[0]?.days_overdue),
    });

    return csvStringifier.getHeaderString() + csvStringifier.stringifyRecords(data);
  }

  async toXlsx(data: ReportData[]): Promise<Buffer> {
    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet('Report');

    worksheet.columns = this.getHeaders(!!data[0]?.days_overdue).map((h) => ({
      header: h.title,
      key: h.id,
      width: 20,
    }));

    worksheet.addRows(data);

    const buffer = await workbook.xlsx.writeBuffer();
    return Buffer.from(buffer as any);
  }

  private formatDate(date: Date): string {
    return date.toISOString().split('T')[0];
  }

  private getHeaders(includeOverdue: boolean) {
    const headers = [
      { id: 'id', title: 'Borrow ID' },
      { id: 'book_title', title: 'Book Title' },
      { id: 'book_author', title: 'Author' },
      { id: 'borrower_name', title: 'Borrower Name' },
      { id: 'borrower_email', title: 'Borrower Email' },
      { id: 'checkout_date', title: 'Checkout Date' },
      { id: 'due_date', title: 'Due Date' },
      { id: 'return_date', title: 'Return Date' },
      { id: 'status', title: 'Status' },
    ];

    if (includeOverdue) {
      headers.push({ id: 'days_overdue', title: 'Days Overdue' });
    }

    return headers;
  }
}
