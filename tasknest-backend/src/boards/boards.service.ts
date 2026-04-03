import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class BoardsService {
  constructor(private prisma: PrismaService) {}

  async findAll() {
    return this.prisma.board.findMany({
      include: { tasks: true },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(id: string) {
    const board = await this.prisma.board.findUnique({
      where: { id },
      include: { tasks: { include: { user: { select: { id: true, name: true } } } } },
    });
    if (!board) throw new NotFoundException('Доска не найдена');
    return board;
  }

  async create(title: string) {
    return this.prisma.board.create({ data: { title } });
  }

  async update(id: string, title: string) {
    await this.findOne(id);
    return this.prisma.board.update({ where: { id }, data: { title } });
  }

  async remove(id: string) {
    await this.findOne(id);
    return this.prisma.board.delete({ where: { id } });
  }
}
