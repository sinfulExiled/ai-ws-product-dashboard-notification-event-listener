import { WebSocketServer, WebSocket } from "ws";
import { Server } from "http";

let wss: WebSocketServer;

export function initWebSocket(server: Server) {
  wss = new WebSocketServer({ noServer: true });

  server.on("upgrade", (req, socket, head) => {
    wss.handleUpgrade(
      req as import("http").IncomingMessage,
      socket as import("net").Socket,
      head as Buffer,
      (ws: WebSocket) => {
        wss.emit("connection", ws, req as import("http").IncomingMessage);
      }
    );
  });

  wss.on("connection", (ws: WebSocket) => {
    console.log("🔌 Client connected to Notifications WS");
    ws.send(
      JSON.stringify({
        type: "system",
        message: "Connected to Notifications Service",
      })
    );
  });
}

export function broadcast(event: any) {
  if (!wss) return;
  wss.clients.forEach((client: WebSocket) => {
    if (client.readyState === WebSocket.OPEN) {
      client.send(JSON.stringify(event));
    }
  });
}
