import type { SupplierHotel } from "./types.js";

const supplierApiUrl = process.env.SUPPLIER_API_URL || "http://localhost:3000";

const fetchSupplier = async (path: string): Promise<SupplierHotel[]> => {
  const response = await fetch(`${supplierApiUrl}${path}`);

  if (!response.ok) {
    throw new Error(`Supplier request failed: ${path} (${response.status})`);
  }

  return response.json() as Promise<SupplierHotel[]>;
};

export const fetchSupplierA = async (city: string): Promise<SupplierHotel[]> => {
  return fetchSupplier(`/supplierA/hotels?city=${encodeURIComponent(city)}`);
};

export const fetchSupplierB = async (city: string): Promise<SupplierHotel[]> => {
  return fetchSupplier(`/supplierB/hotels?city=${encodeURIComponent(city)}`);
};
