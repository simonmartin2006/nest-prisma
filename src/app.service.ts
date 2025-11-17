import { Injectable } from '@nestjs/common';
import { PrismaService } from './prisma.service';
import { CreateUserDto } from './createuser.dto';
import { UpdateUserDto } from './updateuser.dto';

@Injectable()
export class AppService {
  constructor(private readonly db: PrismaService) {}

  getUsers() {
    return this.db.user.findMany();
  }

  getUser(id: number) {
    return this.db.user.findUnique({
      where: {
        id: id
      }
    })
  }

  deleteUser(id: number) {
    return this.db.user.delete({
      where: {
        id
      }
    })
  }

  addUser(user: CreateUserDto) {
    return this.db.user.create({
      data: user
    })
  }

  updateUser(user: UpdateUserDto, id: number) {
    return this.db.user.update({
      where: { id },
      data: user
    })
  }


  getHello(): string {
    return 'Hello World!';
  }
}
