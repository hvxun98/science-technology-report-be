import { Controller, Get, Param, Query } from '@nestjs/common';
import { PostsService } from './posts.service';

@Controller('posts')
export class PostsController {
  constructor(private postsService: PostsService) {}

  @Get()
  getAll(@Query('signal') signal?: string, @Query('source') source?: string) {
    return this.postsService.getAll(signal, source);
  }

  @Get('configs')
  getConfigs() { return this.postsService.getConfigs(); }

  @Get(':id')
  getById(@Param('id') id: string) { return this.postsService.getById(+id); }
}
