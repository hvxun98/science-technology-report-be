import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class BriefsService {
  constructor(private prisma: PrismaService) {}

  async getAll() {
    return this.prisma.dailyBrief.findMany();
  }

  async getById(id: string) {
    const brief = await this.prisma.dailyBrief.findUnique({ where: { id } });
    if (!brief) throw new NotFoundException('Brief not found');
    return brief;
  }

  async getAgents() {
    return this.prisma.aiAgentActivity.findMany();
  }
}

