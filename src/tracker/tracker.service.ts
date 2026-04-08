import { Injectable } from '@nestjs/common';
import { nghiQuyet57KPIs, nghiQuyetTable } from './tracker.data';

@Injectable()
export class TrackerService {
  getKPIs() { return nghiQuyet57KPIs; }
  getTable() { return nghiQuyetTable; }
}
