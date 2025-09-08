import http from "http";
import app from "./app";
import { config } from "./config";
import { initRedis } from "./redis";
import { subscribeToProductEvents } from "./events/product";
import { initWebSocket } from "./ws/wsServer";

async function start() {
  await initRedis();
  await subscribeToProductEvents();

  const server = http.createServer(app);
  initWebSocket(server);

  server.listen(config.port, () => {
    console.log(`Notifications Service running on http://localhost:${config.port}`);
  });
}

start().catch((err) => {
  console.error("Failed to start Notifications Service:", err);
});
