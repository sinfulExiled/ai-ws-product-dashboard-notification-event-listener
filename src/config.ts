import dotenv from "dotenv";
dotenv.config();

export const config = {
  port: process.env.PORT || 4002,
  redisUrl: process.env.REDIS_URL || "redis://127.0.0.1:6379",
};
