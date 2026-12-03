import redis from "../config/redis.js";

export const saveHotelOffers = async (city, hotels) => {
  const key = `hotels:${city.toLowerCase()}`;
  const batch = redis.multi();

  batch.del(key);

  if (hotels.length) {
    batch.zAdd(key, hotels.map((hotel) => ({
      score: hotel.price,
      value: JSON.stringify(hotel),
    })));
  }

  await batch.exec();
};

export const filterHotelOffers = async (city, minPrice, maxPrice) => {
  const key = `hotels:${city.toLowerCase()}`;
  const minScore = Number.isFinite(minPrice) ? minPrice : "-inf";
  const maxScore = Number.isFinite(maxPrice) ? maxPrice : "+inf";
  const hotels = await redis.zRangeByScore(key, minScore, maxScore);

  return hotels.map((hotel) => JSON.parse(hotel));
};
