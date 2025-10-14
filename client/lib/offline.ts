export const STORAGE_KEYS = {
  posts: "nile.posts",
  itinerary: "nile.itinerary",
  profile: "nile.profile",
  mapCity: "nile.mapCity",
  welcomeSeen: "nile.welcomeSeen",
  mapPrefs: "nile.mapPrefs",
  savedPlans: "nile.savedPlans",
} as const;

export function save<T>(key: string, value: T) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {}
}
export function load<T>(key: string, fallback?: T): T | null {
  try {
    const v = localStorage.getItem(key);
    return v ? (JSON.parse(v) as T) : (fallback ?? null);
  } catch {
    return fallback ?? null;
  }
}
