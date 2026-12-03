import { Router } from "express";
import {
  getHealth,
  getSupplierAHotels,
  getSupplierBHotels,
} from "../controllers/supplierController.js";

const router = Router();

router.route("/supplierA/hotels").get(getSupplierAHotels);
router.route("/supplierB/hotels").get(getSupplierBHotels);
router.route("/health").get(getHealth);

export default router;
