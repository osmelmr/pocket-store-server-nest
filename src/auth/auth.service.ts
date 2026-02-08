import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(
    private prisma: PrismaService,
    private jwtService: JwtService,
  ) {}

  async login({ email, password }: { email: string; password: string }) {
    const user = await this.prisma.user.findUniqueOrThrow({ where: { email } });
    if (password != user.password) {
      return 'invalid password';
    }
    const access = this.jwtService.sign(
      { sub: user.id, email: user.email },
      { expiresIn: '15m' },
    );
    const refresh = this.jwtService.sign(
      { sub: user.id, email: user.email },
      { expiresIn: '7d' },
    );
    const safeUser = {
      id: user.id,
      email: user.email,
      username: user?.username,
    };

    return {
      user: safeUser,
      access,
      refresh,
    };
  }
}
