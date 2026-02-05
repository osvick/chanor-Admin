import { useQuery } from "@tanstack/react-query";
import type { SettlementResponse } from "../../app/_features/settlement/types";

export function useSettlements(page: number = 1) {
  return useQuery<SettlementResponse>({
    queryKey: ["settlements", page],

    queryFn: async () => {
      const res = await fetch(
        `/api/supervisors/settlement?page=${page}`,
        { credentials: "include" }
      );

      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.error || "Failed to fetch settlements");
      }

      return res.json();
    },

    placeholderData: (prev) => prev,
  });
}
