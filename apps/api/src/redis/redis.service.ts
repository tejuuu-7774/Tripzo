import { Injectable, OnModuleDestroy } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import Redis from "ioredis";

@Injectable()
export class RedisService implements OnModuleDestroy {
  private readonly client: Redis;
  constructor(config: ConfigService) {
    this.client = new Redis(config.getOrThrow<string>("REDIS_URL"), {
      lazyConnect: true,
      maxRetriesPerRequest: 1,
    });
  }
  async ping() {
    if (this.client.status === "wait") await this.client.connect();
    return (await this.client.ping()) === "PONG"
      ? ("up" as const)
      : ("down" as const);
  }
  async onModuleDestroy() {
    if (this.client.status !== "end") await this.client.quit();
  }
}
