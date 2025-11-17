import { Injectable } from '@nestjs/common';
import { CreateServerDto } from './dto/create-server.dto';
import { UpdateServerDto } from './dto/update-server.dto';


@Injectable()
export class ServersService {
  constructor(private readonly db: PrismaService) {}
  
    create(createServerDto: CreateServerDto) {
      return this.db.servers.create({
        data: createServerDto
      })
    }
  
    findAll() {
      return this.db.servers.findMany();
    }
  
    findOne(id: number) {
      return this.db.user.findUnique({
        where: {
          id: id
        }
      })
    }
  
    update(id: number, updateMyuserDto: UpdateMyuserDto) {
      return this.db.user.update({
        where: { id },
        data: updateMyuserDto
      })
    }
  
    remove(id: number) {
      return this.db.user.delete({
        where: {
          id
        }
      })
    }
  }
