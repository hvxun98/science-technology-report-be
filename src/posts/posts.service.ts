import { Injectable, NotFoundException } from '@nestjs/common';
import { POSTS, SENTIMENT_CONFIG, SIGNAL_CONFIG, SOURCE_TYPE_ICON } from './posts.data';

@Injectable()
export class PostsService {
  getAll(signal?: string, source?: string) {
    let result = [...POSTS];
    if (signal) result = result.filter((p) => p.signalLevel === signal);
    if (source) result = result.filter((p) => p.source === source);
    return result;
  }

  getById(id: number) {
    const post = POSTS.find((p) => p.id === id);
    if (!post) throw new NotFoundException('Post not found');
    return post;
  }

  getConfigs() { return { SENTIMENT_CONFIG, SIGNAL_CONFIG, SOURCE_TYPE_ICON }; }
}
