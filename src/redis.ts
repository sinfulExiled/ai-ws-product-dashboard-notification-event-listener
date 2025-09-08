import { createClient } from "redis";
import { config } from "./config";

export const redisSubscriber = createClient({ url: config.redisUrl });

redisSubscriber.on("error", (err) => {
  console.error("Redis connection error:", err);
});

export async function initRedis() {
  if (!redisSubscriber.isOpen) {
    await redisSubscriber.connect();
  }
}
