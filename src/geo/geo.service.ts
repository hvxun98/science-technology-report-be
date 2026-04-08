import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class GeoService {
  constructor(private prisma: PrismaService) {}

  async getProfiles() {
    return this.prisma.countryProfile.findMany();
  }

  async getBelferWeights() {
    return this.prisma.belferWeight.findMany();
  }

  async getTMR() {
    return this.prisma.aspiTmr.findMany();
  }

  async getSupplyChain() {
    return this.prisma.supplyChainRisk.findMany();
  }
}

