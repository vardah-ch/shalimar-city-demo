// ============================================================
// FACILITIES DATA
// Sample/demo entries only. Do not publish any facility here
// as confirmed until the developer verifies it in writing.
// Each entry is tagged "confirmed: false" by default — flip it
// once verified.
// ============================================================

export const facilityCategories = [
  "Security",
  "Road Network",
  "Parks",
  "Mosque",
  "Commercial Area",
  "Water & Sewerage",
  "Utilities",
  "Education",
  "Healthcare",
];

export const facilities = {
  "shalimar-city": [
    { category: "Security", label: "Boundary & entrance security", confirmed: false },
    { category: "Road Network", label: "Carpeted internal roads", confirmed: false },
    { category: "Parks", label: "Community park", confirmed: false },
    { category: "Mosque", label: "Central mosque", confirmed: false },
    { category: "Commercial Area", label: "Commercial zone", confirmed: false },
    { category: "Utilities", label: "Electricity & gas connectivity", confirmed: false },
  ],
  "falak-garden": [
    { category: "Road Network", label: "Internal road network", confirmed: false },
    { category: "Parks", label: "Green spaces", confirmed: false },
    { category: "Water & Sewerage", label: "Water & sewerage system", confirmed: false },
    { category: "Utilities", label: "Electricity connectivity", confirmed: false },
  ],
};

export default facilities;
