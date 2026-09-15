// ============================================================
// STORAGE SERVICE
// Demo persistence via localStorage. Swap the implementations
// below for real API calls (see services/api.js) once a backend
// is available — the calling code will not need to change.
// ============================================================

const KEYS = {
  INQUIRIES: "sc_inquiries",
  AUTH: "sc_admin_auth",
  PROJECTS_OVERRIDE: "sc_projects_override",
};

function read(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function write(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // storage unavailable — fail silently in demo mode
  }
}

export const storage = {
  getInquiries: () => read(KEYS.INQUIRIES, []),
  addInquiry: (inquiry) => {
    const list = read(KEYS.INQUIRIES, []);
    const withMeta = {
      ...inquiry,
      id: Date.now(),
      date: new Date().toISOString(),
      status: "New",
    };
    write(KEYS.INQUIRIES, [withMeta, ...list]);
    return withMeta;
  },
  updateInquiryStatus: (id, status) => {
    const list = read(KEYS.INQUIRIES, []);
    const updated = list.map((i) => (i.id === id ? { ...i, status } : i));
    write(KEYS.INQUIRIES, updated);
    return updated;
  },
  deleteInquiry: (id) => {
    const list = read(KEYS.INQUIRIES, []);
    const updated = list.filter((i) => i.id !== id);
    write(KEYS.INQUIRIES, updated);
    return updated;
  },
  getAuth: () => read(KEYS.AUTH, null),
  setAuth: (session) => write(KEYS.AUTH, session),
  clearAuth: () => localStorage.removeItem(KEYS.AUTH),
};

export default storage;
