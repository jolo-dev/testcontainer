import { RedisClient } from 'bun'

export const setRedis = async (key: string, value: string, redisClient: RedisClient) => {
  await redisClient.connect();
  await redisClient.set(key, value);
}

export const getRedis = async (key: string, redisClient: RedisClient) => {
  await redisClient.connect();
  return await redisClient.get(key);
}
