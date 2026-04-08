import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class ReportsService {
  constructor(private prisma: PrismaService) {}

  async getAll() {
    return this.prisma.weeklyReport.findMany({ orderBy: { createdAt: 'desc' } });
  }

  async getById(id: string) {
    const report = await this.prisma.weeklyReport.findUnique({ where: { id } });
    if (!report) throw new NotFoundException('Report not found');
    return report;
  }

  async generate() {
    const now = new Date();
    const weekNum = Math.ceil((now.getDate()) / 7) + 12;
    const newReport = await this.prisma.weeklyReport.create({
      data: {
        id: `rpt-w${weekNum}-${now.getFullYear()}-${Math.floor(Math.random()*1000)}`,
        week: weekNum,
        year: now.getFullYear(),
        title: `Tổng kết xu hướng KH&CN — Tuần ${weekNum}/${now.getFullYear()}`,
        dateRange: `${now.toLocaleDateString('vi-VN')}`,
        status: 'draft',
        summary: '⚡ AI đang tổng hợp dữ liệu từ 47 nguồn...',
        sections: [
          { title: '1. Tổng quan xu hướng tuần', content: 'Đang phân tích...' },
          { title: '2. Phân tích chiến lược', content: 'Đang tổng hợp...' },
        ],
      },
    });
    return newReport;
  }

  async update(id: string, updates: any) {
    try {
      const report = await this.prisma.weeklyReport.update({
        where: { id },
        data: updates,
      });
      return report;
    } catch (e) {
      throw new NotFoundException('Report not found');
    }
  }
}

