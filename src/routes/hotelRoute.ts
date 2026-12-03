import { Router } from "express";
import { getHotels } from "../controllers/hotelController.js";

const router = Router();

router.route("/").get(getHotels);

export default router;
