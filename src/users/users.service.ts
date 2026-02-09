import { Injectable } from '@nestjs/common';
//interfaces
import { CreateUserInterface } from './interface/create-user.interface';
import { UpdateUserInterface } from './interface/update-user.interface';
//prisma
import { PrismaService } from 'src/prisma/prisma.service';

import * as bcrypt from 'bcrypt';

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}

  async create(createUser: CreateUserInterface) {
    console.log('Creating user with data:', createUser);
    const hashedPassword = await bcrypt.hash(createUser.password, 10);
    const data = { ...createUser, password: hashedPassword };
    return this.prisma.user.create({ data });
  }

  findAll() {
    return this.prisma.user.findMany();
  }

  async findOne(id: string) {
    const user = await this.prisma.user.findUnique({ where: { id } });

    if (!user) {
      throw new Error('User not found'); // o lanzar NotFoundException en NestJS
    }

    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { password, ...safeUser } = user;
    return { user: safeUser };
  }

  update(id: string, updateUser: UpdateUserInterface) {
    return this.prisma.user.update({ where: { id }, data: updateUser });
  }

  remove(id: string) {
    return this.prisma.user.delete({ where: { id } });
  }
}
