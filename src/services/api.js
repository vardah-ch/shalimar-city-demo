// ============================================================
// FUTURE API LAYER (not wired up yet)
// This is a placeholder so the frontend architecture is already
// backend-ready. Once a real backend exists, implement these
// functions with fetch()/axios calls and swap them in where
// services/storage.js is currently used for inquiries.
// ============================================================

export async function submitInquiry(payload) {
  // Example future implementation:
  // return fetch("/api/inquiries", {
  //   method: "POST",
  //   headers: { "Content-Type": "application/json" },
  //   body: JSON.stringify(payload),
  // }).then((res) => res.json());
  throw new Error("API not connected yet — using local demo storage.");
}

export default { submitInquiry };
