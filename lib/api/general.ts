import { apiFetch } from "./index";

export function getNotifications(limit = 10) {
  return apiFetch(`/api/general/notifications?limit=${limit}`);
}

export function getSettlement(period: string) {
  return apiFetch(`/api/general/settlement?period=${period}`);
}
