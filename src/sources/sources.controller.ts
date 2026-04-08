import { Controller, Get, Query } from '@nestjs/common';
import { SourcesService } from './sources.service';

@Controller('sources')
export class SourcesController {
  constructor(private sourcesService: SourcesService) {}

  @Get()
  getAll(@Query('category') category?: string) { return this.sourcesService.getAll(category); }

  @Get('tiers')
  getTiers() { return this.sourcesService.getTiers(); }

  @Get('social-feed')
  getSocialFeed() { return this.sourcesService.getSocialFeed(); }
}
