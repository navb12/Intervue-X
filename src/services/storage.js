// IndexedDB storage for attempt records & audio Blobs
const DB_NAME = "IntervueX_DB";
const DB_VERSION = 1;
const STORE_NAME = "attempts";

function openDB() {
  return new Promise((resolve, reject) => {
    if (typeof window === "undefined" || !window.indexedDB) {
      reject(new Error("IndexedDB is not supported in this environment."));
      return;
    }

    const request = window.indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = (event) => {
      const db = event.target.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        const store = db.createObjectStore(STORE_NAME, { keyPath: "id" });
        store.createIndex("category", "category", { unique: false });
        store.createIndex("createdAt", "createdAt", { unique: false });
      }
    };

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

/**
 * Save an interview attempt to IndexedDB and fallback metadata in localStorage
 */
export async function saveAttempt(attempt) {
  const record = {
    ...attempt,
    id: attempt.id || `att_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    createdAt: attempt.createdAt || new Date().toISOString(),
  };

  try {
    const db = await openDB();
    await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, "readwrite");
      const store = tx.objectStore(STORE_NAME);
      const req = store.put(record);
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  } catch (err) {
    console.warn("IndexedDB save failed, falling back to localStorage", err);
  }

  // Also maintain metadata (excluding huge binary blob) in localStorage for fast retrieval
  try {
    const meta = { ...record };
    delete meta.audioBlob;
    const existing = JSON.parse(localStorage.getItem("intervue_x_attempts") || "[]");
    const updated = [meta, ...existing.filter((item) => item.id !== meta.id)];
    localStorage.setItem("intervue_x_attempts", JSON.stringify(updated.slice(0, 100)));
  } catch (err) {
    console.warn("localStorage mirror failed", err);
  }

  return record;
}

/**
 * Retrieve all saved attempts sorted newest first
 */
export async function getAttempts() {
  try {
    const db = await openDB();
    const records = await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, "readonly");
      const store = tx.objectStore(STORE_NAME);
      const req = store.getAll();
      req.onsuccess = () => resolve(req.result || []);
      req.onerror = () => reject(req.error);
    });

    if (records && records.length > 0) {
      // attach temporary object URL for audio blobs if present
      return records
        .map((r) => {
          if (r.audioBlob && !r.audioUrl) {
            try {
              return { ...r, audioUrl: URL.createObjectURL(r.audioBlob) };
            } catch {
              return r;
            }
          }
          return r;
        })
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    }
  } catch (err) {
    console.warn("IndexedDB retrieval failed, falling back to localStorage", err);
  }

  // Fallback from localStorage
  try {
    const stored = JSON.parse(localStorage.getItem("intervue_x_attempts") || "[]");
    return stored.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  } catch {
    return [];
  }
}

/**
 * Delete a specific attempt by ID
 */
export async function deleteAttempt(id) {
  try {
    const db = await openDB();
    await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, "readwrite");
      const store = tx.objectStore(STORE_NAME);
      const req = store.delete(id);
      req.onsuccess = () => resolve();
      req.onerror = () => reject(req.error);
    });
  } catch (err) {
    console.warn("IndexedDB delete failed", err);
  }

  try {
    const stored = JSON.parse(localStorage.getItem("intervue_x_attempts") || "[]");
    const filtered = stored.filter((item) => item.id !== id);
    localStorage.setItem("intervue_x_attempts", JSON.stringify(filtered));
  } catch (err) {
    console.warn("localStorage delete mirror failed", err);
  }
}

