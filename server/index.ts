import "dotenv/config";
import express from "express";
import cors from "cors";
import { handleDemo } from "./routes/demo";
import { handleQuoteRequest } from "./routes/quote-request";
import { handleReviewSubmission } from "./routes/submit-review";
import { getReviews } from "./routes/get-reviews";

export function createServer() {
  const app = express();

  // Middleware
  app.use(cors());
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // Serve uploaded files
  app.use("/uploads", express.static("uploads"));

  // Example API routes
  app.get("/api/ping", (_req, res) => {
    const ping = process.env.PING_MESSAGE ?? "ping";
    res.json({ message: ping });
  });

  app.get("/api/demo", handleDemo);

  // Quote request route
  app.post("/api/quote-request", handleQuoteRequest);

  // Review submission route
  app.post("/api/submit-review", handleReviewSubmission);

  // Get reviews route
  app.get("/api/reviews", getReviews);

  return app;
}
