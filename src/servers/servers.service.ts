import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { CreateServerDto } from './dto/create-server.dto';

@Injectable()
export class ServersService {
  constructor(private prisma: PrismaService) {}

  findAll() {
    return this.prisma.server.findMany();
  }

  async findOne(id: number) {
    const server = await this.prisma.server.findUnique({ where: { id } });

    if (!server) throw new NotFoundException('Server not found');

    return server;
  }

  create(data: CreateServerDto) {
    return this.prisma.server.create({ data });
  }

  async remove(id: number) {
    await this.findOne(id); // dobja a 404-et, ha nem létezik
    return this.prisma.server.delete({ where: { id } });
  }
}
