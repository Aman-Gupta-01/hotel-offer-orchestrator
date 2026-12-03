import { filterHotelOffers, saveHotelOffers } from "../services/hotelService.js";
import { getHotelOffers } from "../services/temporalService.js";

export const getHotels = async (req, res, next) => {
  try {
    const city = String(req.query.city || "").trim();

    if (!city) {
      return res.status(400).json({ message: "city query parameter is required" });
    }

    const minPrice = req.query.minPrice === undefined
      ? Number.NEGATIVE_INFINITY
      : Number(req.query.minPrice);
    const maxPrice = req.query.maxPrice === undefined
      ? Number.POSITIVE_INFINITY
      : Number(req.query.maxPrice);

    if (Number.isNaN(minPrice) || Number.isNaN(maxPrice) || minPrice > maxPrice) {
      return res.status(400).json({
        message: "minPrice and maxPrice must be valid numbers, with minPrice <= maxPrice",
      });
    }

    const hotels = await getHotelOffers(city);
    await saveHotelOffers(city, hotels);

    const filteredHotels = await filterHotelOffers(city, minPrice, maxPrice);
    return res.status(200).json(filteredHotels);
  } catch (error) {
    error.statusCode = 503;
    next(error);
  }
};
