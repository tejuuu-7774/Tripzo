import { Controller, Get } from "@nestjs/common";
import { DatabaseService } from "../database/database.service";
import { RedisService } from "../redis/redis.service";

@Controller("health")
export class HealthController {
  constructor(
    private readonly database: DatabaseService,
    private readonly redis: RedisService,
  ) {}

  @Get()
  async check() {
    const [database, redis] = await Promise.all([
      this.database.ping().catch(() => "down" as const),
      this.redis.ping().catch(() => "down" as const),
    ]);
    return {
      status: database === "up" && redis === "up" ? "ok" : "degraded",
      service: "tripzo-api",
      dependencies: { database, redis },
      timestamp: new Date().toISOString(),
    };
  }
}
