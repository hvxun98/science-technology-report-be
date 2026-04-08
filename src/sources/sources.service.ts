import { Injectable } from '@nestjs/common';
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

  async getTiers() {
    return this.prisma.signalTier.findMany();
  }

  async getSocialFeed() {
    return this.prisma.socialFeedItem.findMany();
  }
}

