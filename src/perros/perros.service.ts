import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreatePerroDto } from './dto/create-perro.dto.js';
import { UpdatePerroDto } from './dto/update-perro.dto.js';

@Injectable()
export class PerrosService {
  constructor(private readonly prisma: PrismaService) {}

  findAll() {
    return this.prisma.perro.findMany({ where: { estado: 'DISPONIBLE' } });
  }

  async findOne(id: number) {
    const perro = await this.prisma.perro.findUnique({ where: { id } });
    if (!perro) {
      throw new NotFoundException('Perro no encontrado');
    }
    return perro;
  }

  create(createPerroDto: CreatePerroDto) {
    return this.prisma.perro.create({ data: createPerroDto });
  }

  async update(id: number, updatePerroDto: UpdatePerroDto) {
    await this.findOne(id);
    return this.prisma.perro.update({
      where: { id },
      data: updatePerroDto,
    });
  }

  async remove(id: number) {
    await this.findOne(id);
    return this.prisma.perro.delete({ where: { id } });
  }
}
