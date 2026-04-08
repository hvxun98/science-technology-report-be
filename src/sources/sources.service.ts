import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class SourcesService {
  constructor(private prisma: PrismaService) {}

  async getAll(category?: string) {
    if (category) {
      return this.prisma.osintSource.findMany({ where: { category } });
    }
    return this.prisma.osintSource.findMany();
  }

  async createSource(data: { category: string, name: string, url: string, region: string }) {
    return this.prisma.osintSource.create({
      data: {
        ...data,
        status: 'live',
        lastUpdate: 'Vừa thêm',
        frequency: 'Thời gian thực',
        signals: 0,
      }
    });
  }

  async updateSource(id: number, data: any) {
    return this.prisma.osintSource.update({ where: { id }, data }).catch(() => {
      throw new NotFoundException('Source not found');
    });
  }

  async deleteSource(id: number) {
    return this.prisma.osintSource.delete({ where: { id } }).catch(() => {
      throw new NotFoundException('Source not found');
    });
  }

  async getTiers() {
    return this.prisma.signalTier.findMany();
  }

  async createTier(data: { level: string, label: string, color: string, bgColor: string, borderColor: string, icon: string }) {
    return this.prisma.signalTier.create({
      data: {
        ...data,
        sources: [],
        description: '',
        count: 0
      }
    });
  }

  async updateTier(id: number, data: any) {
    return this.prisma.signalTier.update({ where: { id }, data }).catch(() => {
      throw new NotFoundException('Tier not found');
    });
  }

  async deleteTier(id: number) {
    return this.prisma.signalTier.delete({ where: { id } }).catch(() => {
      throw new NotFoundException('Tier not found');
    });
  }

  async getSocialFeed() {
    return this.prisma.socialFeedItem.findMany();
  }
}


