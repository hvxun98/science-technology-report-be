import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class SignalsService {
  constructor(private prisma: PrismaService) {}

  async getTechGroups() {
    return this.prisma.techGroup.findMany();
  }

  async getAlerts(severity?: string) {
    if (severity) {
      return this.prisma.signalAlert.findMany({ where: { severity } });
    }
    return this.prisma.signalAlert.findMany();
  }

  async getTicker() {
    const messages = await this.prisma.tickerMessage.findMany({
      orderBy: { order: 'asc' },
    });
    return messages.map((m) => m.message);
  }
}

