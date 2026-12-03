import { proxyActivities } from "@temporalio/workflow";
import type * as activities from "./activities.js";
import type { HotelOffer, SupplierHotel } from "./types.js";

const { fetchSupplierA, fetchSupplierB } = proxyActivities<typeof activities>({
  startToCloseTimeout: "15 seconds",
  retry: { maximumAttempts: 2, initialInterval: "1 second" },
});

export async function compareHotelOffers(city: string): Promise<HotelOffer[]> {
  const [offersA, offersB] = await Promise.all([
    fetchSupplierA(city),
    fetchSupplierB(city),
  ]);
  const bestOffers = new Map<string, HotelOffer>();

  const addOffers = (hotels: SupplierHotel[], supplier: HotelOffer["supplier"]): void => {
    for (const hotel of hotels) {
      const hotelName = hotel.name.trim().toLowerCase();
      const offer: HotelOffer = {
        name: hotel.name,
        price: hotel.price,
        supplier,
        commissionPct: hotel.commissionPct,
      };
      const currentOffer = bestOffers.get(hotelName);

      if (!currentOffer || offer.price < currentOffer.price) {
        bestOffers.set(hotelName, offer);
      }
    }
  };

  addOffers(offersA, "Supplier A");
  addOffers(offersB, "Supplier B");

  return [...bestOffers.values()].sort((a, b) => a.name.localeCompare(b.name));
}
