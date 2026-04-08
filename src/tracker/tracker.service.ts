import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class TrackerService {
  constructor(private prisma: PrismaService) {}

  async getKPIs() {
    return this.prisma.kpi.findMany();
  }

  async getTable() {
    return this.prisma.nqTarget.findMany();
  }
}

