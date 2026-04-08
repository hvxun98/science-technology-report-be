import { Injectable } from '@nestjs/common';
import { techGroups, signalAlerts, tickerMessages } from './signals.data';

@Injectable()
export class SignalsService {
  getTechGroups() { return techGroups; }

  getAlerts(severity?: string) {
    if (severity) return signalAlerts.filter((a) => a.severity === severity);
    return signalAlerts;
  }

  getTicker() { return tickerMessages; }
}
