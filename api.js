const BASE_URL = "https://vpic.nhtsa.dot.gov/api/vehicles";

export const getAllManufacturers = async () => {
  const res = await fetch(`${BASE_URL}/getallmanufacturers?format=json`);
  const data = await res.json();
  return data.Results;
};

export const getManufacturerDetails = async (manufacturerId) => {
  const res = await fetch(`${BASE_URL}/getmanufacturerdetails/${manufacturerId}?format=json`);
  const data = await res.json();
  return data.Results;
};