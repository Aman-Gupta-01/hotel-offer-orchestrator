import express from "express";
import { connectRedis } from "./config/redis.js";
import hotelRoute from "./routes/hotelRoute.js";
import supplierRoute from "./routes/supplierRoute.js";
import { errorHandler } from "./middleware/errorHandler.js";

const app = express();
const port = Number(process.env.PORT || 3000);

app.use(express.json());
app.use("/api/hotels", hotelRoute);
app.use("/", supplierRoute);
app.use(errorHandler);

const startServer = async (): Promise<void> => {
  try {
    await connectRedis();
    app.listen(port, () => {
      console.log(`Hotel Offer Orchestrator is running on localhost:${port}`);
    });
  } catch (error) {
    console.error("Failed to start Hotel Offer Orchestrator:", error);
    process.exit(1);
  }
};

void startServer();
