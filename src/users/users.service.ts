import { Injectable } from '@nestjs/common';
//interfaces
import { CreateUserInterface } from './interface/create-user.interface';
import { UpdateUserInterface } from './interface/update-user.interface';
//prisma
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}

  create(createUser: CreateUserInterface) {
    return this.prisma.user.create({ data: createUser });
  }

  findAll() {
    return this.prisma.user.findMany();
  }

  findOne(id: string) {
    return this.prisma.user.findUnique({ where: { id } });
  }

  update(id: string, updateUser: UpdateUserInterface) {
    return this.prisma.user.update({ where: { id }, data: updateUser });
  }

  remove(id: string) {
    return this.prisma.user.delete({ where: { id } });
  }
}
