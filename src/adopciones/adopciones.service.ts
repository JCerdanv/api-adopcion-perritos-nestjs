import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateAdopcionDto } from './dto/create-adopcion.dto.js';
import { UpdateAdopcionDto } from './dto/update-adopcion.dto.js';

@Injectable()
export class AdopcionesService {
  constructor(private readonly prisma: PrismaService) {}

  findAll() {
    return this.prisma.adopcion.findMany({
      include: { perro: true, user: { select: { id: true, name: true, email: true } } },
    });
  }

  findMine(userId: number) {
    return this.prisma.adopcion.findMany({
      where: { userId },
      include: { perro: true },
    });
  }

  async findOne(id: number) {
    const adopcion = await this.prisma.adopcion.findUnique({
      where: { id },
      include: { perro: true },
    });
    if (!adopcion) {
      throw new NotFoundException('Solicitud de adopción no encontrada');
    }
    return adopcion;
  }

  async create(userId: number, createAdopcionDto: CreateAdopcionDto) {
    const perro = await this.prisma.perro.findUnique({
      where: { id: createAdopcionDto.perroId },
    });

    if (!perro) {
      throw new NotFoundException('Perro no encontrado');
    }

    if (perro.estado !== 'DISPONIBLE') {
      throw new BadRequestException('El perro no está disponible para adopción');
    }

    return this.prisma.adopcion.create({
      data: {
        userId,
        perroId: createAdopcionDto.perroId,
        mensaje: createAdopcionDto.mensaje,
      },
    });
  }

  async update(id: number, updateAdopcionDto: UpdateAdopcionDto) {
    const adopcion = await this.findOne(id);

    if (updateAdopcionDto.estado === 'APROBADA') {
      await this.prisma.perro.update({
        where: { id: adopcion.perroId },
        data: { estado: 'ADOPTADO' },
      });
    }

    return this.prisma.adopcion.update({
      where: { id },
      data: { estado: updateAdopcionDto.estado },
    });
  }
}
