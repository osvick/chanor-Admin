import { apiFetch } from "./index";
import type { UsersResponse } from "@/app/_features/user-view/types";
import type { Period } from "@/lib/types/period";

export function getUsersAnalytics(params: {
  period: Period;
  page: number;
  limit: number;
  search?: string;
}) {
  const { period, page, limit, search } = params;

  const qs = new URLSearchParams({
    period,
    page: String(page),
    limit: String(limit),
    ...(search ? { search } : {}),
  });

  return apiFetch<UsersResponse>(   // ✅ generic provided
    `/api/analytics/users?${qs.toString()}`
  );
}
