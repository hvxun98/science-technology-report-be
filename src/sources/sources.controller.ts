import { Controller, Get, Post, Put, Delete, Query, Body, Param } from '@nestjs/common';
import { SourcesService } from './sources.service';

@Controller('sources')
export class SourcesController {
  constructor(private sourcesService: SourcesService) {}

  @Get()
  getAll(@Query('category') category?: string) { return this.sourcesService.getAll(category); }

  @Post()
  createSource(@Body() body: any) { return this.sourcesService.createSource(body); }

  @Put(':id')
  updateSource(@Param('id') id: string, @Body() body: any) { return this.sourcesService.updateSource(Number(id), body); }

  @Delete(':id')
  deleteSource(@Param('id') id: string) { return this.sourcesService.deleteSource(Number(id)); }

  @Get('tiers')
  getTiers() { return this.sourcesService.getTiers(); }

  @Post('tiers')
  createTier(@Body() body: any) { return this.sourcesService.createTier(body); }

  @Put('tiers/:id')
  updateTier(@Param('id') id: string, @Body() body: any) { return this.sourcesService.updateTier(Number(id), body); }

  @Delete('tiers/:id')
  deleteTier(@Param('id') id: string) { return this.sourcesService.deleteTier(Number(id)); }

  @Get('social-feed')
  getSocialFeed() { return this.sourcesService.getSocialFeed(); }
}

