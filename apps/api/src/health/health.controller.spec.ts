import { describe, expect, it } from "vitest";
import { HealthController } from "./health.controller";

describe("HealthController", () => {
  it("reports the API and its dependencies as healthy", async () => {
    const database = { ping: async () => "up" as const };
    const redis = { ping: async () => "up" as const };
    await expect(
      new HealthController(database as never, redis as never).check(),
    ).resolves.toMatchObject({
      status: "ok",
      service: "tripzo-api",
      dependencies: { database: "up", redis: "up" },
    });
  });
});
