import { apiFetch } from "./index";

export function getNotifications(limit = 10) {
  // ✅ UPDATED PATH
  return apiFetch(`/api/supervisors/notifications?limit=${limit}`);
}
