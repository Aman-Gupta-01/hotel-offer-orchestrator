const supplierApiUrl = process.env.SUPPLIER_API_URL || "http://localhost:3000";

const fetchSupplier = async (path) => {
  const response = await fetch(`${supplierApiUrl}${path}`);

  if (!response.ok) {
    throw new Error(`Supplier request failed: ${path} (${response.status})`);
  }

  return response.json();
};

export const fetchSupplierA = async (city) => {
  return fetchSupplier(`/supplierA/hotels?city=${encodeURIComponent(city)}`);
};

export const fetchSupplierB = async (city) => {
  return fetchSupplier(`/supplierB/hotels?city=${encodeURIComponent(city)}`);
};
