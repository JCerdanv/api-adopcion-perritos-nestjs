import { Module } from '@nestjs/common';
import { PerrosService } from './perros.service.js';
import { PerrosController } from './perros.controller.js';

@Module({
  controllers: [PerrosController],
  providers: [PerrosService],
})
export class PerrosModule {}
