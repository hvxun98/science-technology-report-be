import { Module } from '@nestjs/common';
import { BriefsService } from './briefs.service';
import { BriefsController } from './briefs.controller';

@Module({ controllers: [BriefsController], providers: [BriefsService] })
export class BriefsModule {}
