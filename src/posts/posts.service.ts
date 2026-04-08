import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { SENTIMENT_CONFIG, SIGNAL_CONFIG, SOURCE_TYPE_ICON } from './posts.data';

@Injectable()
export class PostsService {
  constructor(private prisma: PrismaService) {}

  async getAll(signal?: string, source?: string) {
    const where: any = {};
    if (signal) where.signalLevel = signal;
    if (source) where.source = source;
    return this.prisma.post.findMany({ where });
  }

  async getById(id: number) {
    const post = await this.prisma.post.findUnique({ where: { id } });
    if (!post) throw new NotFoundException('Post not found');
    return post;
  }

  getConfigs() { return { SENTIMENT_CONFIG, SIGNAL_CONFIG, SOURCE_TYPE_ICON }; }
}

