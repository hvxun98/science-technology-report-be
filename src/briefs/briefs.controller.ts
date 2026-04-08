import { Controller, Get, Param } from '@nestjs/common';
import { BriefsService } from './briefs.service';

@Controller('briefs')
export class BriefsController {
  constructor(private briefsService: BriefsService) {}

  @Get()
  getAll() { return this.briefsService.getAll(); }

  @Get('agents')
  getAgents() { return this.briefsService.getAgents(); }

  @Get(':id')
  getById(@Param('id') id: string) { return this.briefsService.getById(id); }
}
