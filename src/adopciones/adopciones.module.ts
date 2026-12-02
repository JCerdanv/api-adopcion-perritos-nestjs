import { Module } from '@nestjs/common';
import { AdopcionesService } from './adopciones.service.js';
import { AdopcionesController } from './adopciones.controller.js';

@Module({
  controllers: [AdopcionesController],
  providers: [AdopcionesService],
})
export class AdopcionesModule {}
