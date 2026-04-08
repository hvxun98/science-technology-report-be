import { Injectable, NotFoundException } from '@nestjs/common';
import { WEEKLY_REPORTS } from './reports.data';

@Injectable()
export class ReportsService {
  getAll() { return WEEKLY_REPORTS; }

  getById(id: string) {
    const report = WEEKLY_REPORTS.find((r) => r.id === id);
    if (!report) throw new NotFoundException('Report not found');
    return report;
  }

  generate() {
    const now = new Date();
    const weekNum = Math.ceil((now.getDate()) / 7) + 12;
    const newReport = {
      id: `rpt-w${weekNum}-${now.getFullYear()}`,
      week: weekNum, year: now.getFullYear(),
      title: `Tổng kết xu hướng KH&CN — Tuần ${weekNum}/${now.getFullYear()}`,
      dateRange: `${now.toLocaleDateString('vi-VN')}`,
      createdAt: now.toISOString(),
      status: 'draft',
      summary: '⚡ AI đang tổng hợp dữ liệu từ 47 nguồn...',
      sections: [
        { title: '1. Tổng quan xu hướng tuần', content: 'Đang phân tích...' },
        { title: '2. Phân tích chiến lược', content: 'Đang tổng hợp...' },
      ],
    };
    WEEKLY_REPORTS.push(newReport);
    return newReport;
  }

  update(id: string, updates: Partial<typeof WEEKLY_REPORTS[0]>) {
    const report = WEEKLY_REPORTS.find((r) => r.id === id);
    if (!report) throw new NotFoundException('Report not found');
    Object.assign(report, updates);
    return report;
  }
}
