import { Injectable, NotFoundException } from '@nestjs/common';
import { dailyBriefs, aiAgentActivity } from './briefs.data';

@Injectable()
export class BriefsService {
  getAll() { return dailyBriefs; }

  getById(id: string) {
    const brief = dailyBriefs.find((b) => b.id === id);
    if (!brief) throw new NotFoundException('Brief not found');
    return brief;
  }

  getAgents() { return aiAgentActivity; }
}
