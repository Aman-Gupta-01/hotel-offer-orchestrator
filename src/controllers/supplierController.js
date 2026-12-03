import { getSupplierHotels } from "../data/supplierData.js";
import redis from "../config/redis.js";

export const getSupplierAHotels = (req, res, next) => {
  try {
    return res.status(200).json(getSupplierHotels("A", String(req.query.city || "")));
  } catch (error) {
    error.statusCode = 503;
    next(error);
  }
};

export const getSupplierBHotels = (req, res, next) => {
  try {
    return res.status(200).json(getSupplierHotels("B", String(req.query.city || "")));
  } catch (error) {
    error.statusCode = 503;
    next(error);
  }
};

export const getHealth = async (req, res) => {
  const suppliers = ["A", "B"].map((supplier) => {
    try {
      getSupplierHotels(supplier, "delhi");
      return { name: `Supplier ${supplier}`, healthy: true };
    } catch {
      return { name: `Supplier ${supplier}`, healthy: false };
    }
  });

  const redisHealthy = await redis.ping().then(() => true).catch(() => false);
  const healthy = suppliers.every((supplier) => supplier.healthy) && redisHealthy;

  return res.status(healthy ? 200 : 503).json({
    status: healthy ? "ok" : "degraded",
    suppliers,
    redis: redisHealthy,
  });
};
