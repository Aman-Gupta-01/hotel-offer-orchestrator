import { NativeConnection, Worker } from "@temporalio/worker";
import { fileURLToPath } from "node:url";
import * as activities from "./activities.js";

const runWorker = async (): Promise<void> => {
  const address = process.env.TEMPORAL_ADDRESS || "localhost:7233";
  const connection = await NativeConnection.connect({ address });
  const workflowsPath = fileURLToPath(new URL("./workflows.js", import.meta.url));
  const worker = await Worker.create({
    connection,
    namespace: process.env.TEMPORAL_NAMESPACE || "default",
    taskQueue: process.env.TEMPORAL_TASK_QUEUE || "hotel-offers",
    workflowsPath,
    activities,
  });

  console.log(`Temporal worker is listening on ${address}`);
  await worker.run();
};

void runWorker().catch((error: unknown) => {
  console.error("Temporal worker failed:", error);
  process.exit(1);
});
