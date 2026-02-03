// app/_features/settlements/hooks/useSettlements.ts
import { useQuery } from "@tanstack/react-query";
import type { SettlementResponse } from "../../app/_features/settlement/type";

export function useSettlements(page: number = 1) {
  return useQuery<SettlementResponse>({
    queryKey: ["settlements", page],
    queryFn: async () => {
    
      const res = await fetch(`/api/general/settlement?page=${page}`);
      if (!res.ok) throw new Error("Failed to fetch settlements");
      return res.json();
    },
    placeholderData: (previousData) => previousData,
  });
}