import { Controller, Get } from '@nestjs/common';
import { GeoService } from './geo.service';

@Controller('geo')
export class GeoController {
  constructor(private geoService: GeoService) {}

  @Get('profiles')
  getProfiles() { return this.geoService.getProfiles(); }

  @Get('belfer-weights')
  getBelferWeights() { return this.geoService.getBelferWeights(); }

  @Get('tmr')
  getTMR() { return this.geoService.getTMR(); }

  @Get('supply-chain')
  getSupplyChain() { return this.geoService.getSupplyChain(); }
}
