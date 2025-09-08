// notifications-service/src/consumer.ts
import Redis from "ioredis";
import WebSocket from "ws";

const redis = new Redis({ host: process.env.REDIS_HOST || "redis" });
const clients: WebSocket[] = [];

export function registerClient(ws: WebSocket) {
  clients.push(ws);
}

export function startEventConsumer() {
  redis.subscribe("events", () => {
    console.log("🔔 Notifications subscribed to Redis events");
  });

  redis.on("message", (_, message) => {
    const event = JSON.parse(message);
    console.log("Notifications received event:", event);

    if (event.type === "LowStockWarning") {
      const notification = {
        type: "warning",
        message: `Low stock for product ${event.productId} (${event.quantity} left)`,
        timestamp: Date.now(),
      };

      clients.forEach((ws) => ws.send(JSON.stringify(notification)));
    }
  });
}
