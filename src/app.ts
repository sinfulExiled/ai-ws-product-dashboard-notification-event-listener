import express from "express";
import cors from "cors";
import { errorHandler } from "./middleware/errorHandler";

const app = express();

app.use(
  cors({
    origin: "http://localhost:3000",
    credentials: true,
  })
);

app.use(express.json());

app.get("/", (_req, res) => {
  res.json({ status: "Notification Service is running" });
});

app.use(errorHandler);

export default app;
