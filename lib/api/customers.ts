import { apiFetch } from "./index";

export function getCustomers(params: {
  page: number;
  limit: number;
  search?: string;
}) {
  const { page, limit, search } = params;

  const qs = new URLSearchParams({
    page: String(page),
    limit: String(limit),
    ...(search ? { search } : {}),
  });

  // ✅ UPDATED PATH
  return apiFetch(`/api/supervisors/customers?${qs}`);
}
