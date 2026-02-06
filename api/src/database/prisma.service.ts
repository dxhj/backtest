import { Injectable, OnModuleInit } from '@nestjs/common';
import { Prisma, PrismaClient } from '../../generated/prisma/client';
import { PrismaMariaDb } from '@prisma/adapter-mariadb';


@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit {
  constructor() {
    const adapter = new PrismaMariaDb(process.env.DATABASE_URL!);
    super({
      adapter, log: [{
        emit: 'event',
        level: 'query',
      }],
    });
  }

  async onModuleInit() {
    await this.$connect();

    this.$on('query' as never, (e: Prisma.QueryEvent) => {
      console.log('Query: ' + e.query)
      console.log('Params: ' + e.params)
      console.log('Duration: ' + e.duration + 'ms')
    })
  }

  async onModuleDestroy() {
    await this.$disconnect();
  }
}




