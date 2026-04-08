import { Controller, Get } from '@nestjs/common';
import { TrackerService } from './tracker.service';

@Controller('tracker')
export class TrackerController {
  constructor(private trackerService: TrackerService) {}

  @Get('kpis')
  getKPIs() { return this.trackerService.getKPIs(); }

  @Get('table')
  getTable() { return this.trackerService.getTable(); }
}
