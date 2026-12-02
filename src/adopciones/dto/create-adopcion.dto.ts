import { IsInt, IsOptional, IsString } from 'class-validator';

export class CreateAdopcionDto {
  @IsInt()
  perroId: number;

  @IsOptional()
  @IsString()
  mensaje?: string;
}
