import { Controller, Get, Query } from '@nestjs/common';
import { SignalsService } from './signals.service';
import { Public } from '../common/decorators/public.decorator';

@Controller('signals')
export class SignalsController {
  constructor(private signalsService: SignalsService) {}

  @Get('tech-groups')
  getTechGroups() { return this.signalsService.getTechGroups(); }

  @Get('alerts')
  getAlerts(@Query('severity') severity?: string) { return this.signalsService.getAlerts(severity); }

  @Public()
  @Get('ticker')
  getTicker() { return this.signalsService.getTicker(); }
}
