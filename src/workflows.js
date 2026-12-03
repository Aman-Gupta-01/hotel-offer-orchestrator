import { proxyActivities } from "@temporalio/workflow";

const { fetchSupplierA, fetchSupplierB } = proxyActivities({
  startToCloseTimeout: "15 seconds",
  retry: { maximumAttempts: 2, initialInterval: "1 second" },
});

export async function compareHotelOffers(city) {
  const [offersA, offersB] = await Promise.all([
    fetchSupplierA(city),
    fetchSupplierB(city),
  ]);
  const bestOffers = new Map();

  const addOffers = (hotels, supplier) => {
    for (const hotel of hotels) {
      const hotelName = hotel.name.trim().toLowerCase();
      const offer = {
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
