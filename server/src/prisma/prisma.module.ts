import { Global, Module } from '@nestjs/common';
import { PrismaService } from './prisma.service.js';
import { prisma } from './client.js';

@Global()
@Module({
  providers: [
    {
      provide: PrismaService,
      useValue: prisma,
    },
  ],
  exports: [PrismaService],
})
export class PrismaModule {}
