import type { RequestHandler } from "express";
import { getSupplierHotels } from "../data/supplierData.js";
import redis from "../config/redis.js";

export const getSupplierAHotels: RequestHandler = (req, res, next) => {
  try {
    res.status(200).json(getSupplierHotels("A", String(req.query.city || "")));
  } catch (error: unknown) {
    const requestError = error instanceof Error ? error : new Error(String(error));
    next(Object.assign(requestError, { statusCode: 503 }));
  }
};

export const getSupplierBHotels: RequestHandler = (req, res, next) => {
  try {
    res.status(200).json(getSupplierHotels("B", String(req.query.city || "")));
  } catch (error: unknown) {
    const requestError = error instanceof Error ? error : new Error(String(error));
    next(Object.assign(requestError, { statusCode: 503 }));
  }
};

export const getHealth: RequestHandler = async (_req, res) => {
  const suppliers = (["A", "B"] as const).map((supplier) => {
    try {
      getSupplierHotels(supplier, "delhi");
      return { name: `Supplier ${supplier}`, healthy: true };
    } catch {
      return { name: `Supplier ${supplier}`, healthy: false };
    }
  });

  const redisHealthy = await redis.ping().then(() => true).catch(() => false);
  const healthy = suppliers.every((supplier) => supplier.healthy) && redisHealthy;

  res.status(healthy ? 200 : 503).json({
    status: healthy ? "ok" : "degraded",
    suppliers,
    redis: redisHealthy,
  });
};
