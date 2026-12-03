import { Client, Connection } from "@temporalio/client";

export const getHotelOffers = async (city: string) => {
  const connection = await Connection.connect({
    address: process.env.TEMPORAL_ADDRESS || "localhost:7233",
  });

  try {
    const client = new Client({
      connection,
      namespace: process.env.TEMPORAL_NAMESPACE || "default",
    });
    const workflowId = `hotel-offers-${city.toLowerCase()}-${Date.now()}`;

    return await client.workflow.execute("compareHotelOffers", {
      args: [city],
      workflowId,
      taskQueue: process.env.TEMPORAL_TASK_QUEUE || "hotel-offers",
    });
  } finally {
    await connection.close();
  }
};
