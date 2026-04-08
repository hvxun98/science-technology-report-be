import { Controller, Get, Post, Patch, Param, Body } from '@nestjs/common';
import { ReportsService } from './reports.service';

@Controller('reports')
export class ReportsController {
  constructor(private reportsService: ReportsService) {}

  @Get()
  getAll() { return this.reportsService.getAll(); }

  @Post('generate')
  generate() { return this.reportsService.generate(); }

  @Get(':id')
  getById(@Param('id') id: string) { return this.reportsService.getById(id); }

  @Patch(':id')
  update(@Param('id') id: string, @Body() body: any) { return this.reportsService.update(id, body); }
}
