import { EstadoAdopcion } from '@prisma/client';
import { IsEnum } from 'class-validator';

export class UpdateAdopcionDto {
  @IsEnum(EstadoAdopcion)
  estado: EstadoAdopcion;
}
