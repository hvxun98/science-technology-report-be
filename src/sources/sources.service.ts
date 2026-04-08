import { Injectable } from '@nestjs/common';
import { osintSources, signalTiers, socialFeed } from './sources.data';

@Injectable()
export class SourcesService {
  getAll(category?: string) {
    if (category) return osintSources.filter((s) => s.category === category);
    return osintSources;
  }
  getTiers() { return signalTiers; }
  getSocialFeed() { return socialFeed; }
}
