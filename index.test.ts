import { RedisClient } from "bun";
import { describe, beforeAll, afterAll, it, expect } from 'bun:test'
import { RedisContainer, StartedRedisContainer } from "@testcontainers/redis";
import { getRedis, setRedis } from ".";

describe("Redis", () => {
  let container: StartedRedisContainer;
  let redisClient: RedisClient;

  beforeAll(async () => {
    container = await new RedisContainer("redis:8").start();
    const connectionUrl = container.getConnectionUrl();

    redisClient = new RedisClient(connectionUrl);
    await redisClient.connect();
  }, 30000);

  afterAll(async () => {
    if (redisClient) {
      redisClient.close();
    }
    if (container) {
      await container.stop();
    }
  });

  it("works", async () => {
    await setRedis("key", "val", redisClient);
    const cache = await getRedis("key", redisClient);
    expect(cache).toBe("val");
  });
});
