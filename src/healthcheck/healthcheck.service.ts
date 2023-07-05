import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/database/prisma.service';

@Injectable()
export class HealthcheckService {
  constructor(private prisma: PrismaService) {}

  async checkDB(): Promise<boolean> {
    try {
      await this.prisma.$queryRaw`SELECT 1`;
      return true;
    } catch (e) {
      console.log(e);
      return false;
    }
  }
}
