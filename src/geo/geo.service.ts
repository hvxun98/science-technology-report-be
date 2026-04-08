import { Injectable } from '@nestjs/common';
import { countryProfiles, belferWeights, aspiTMR, supplyChainRisks } from './geo.data';

@Injectable()
export class GeoService {
  getProfiles() { return countryProfiles; }
  getBelferWeights() { return belferWeights; }
  getTMR() { return aspiTMR; }
  getSupplyChain() { return supplyChainRisks; }
}
