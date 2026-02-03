import { useQuery } from "@tanstack/react-query";
import type { CustomersResponse } from "../../app/_features/customers/types";

export function useCustomers(page: number = 1) {
  return useQuery<CustomersResponse>({
    queryKey: ["customers", page],
    queryFn: async () => {
      const res = await fetch(`/api/customers?page=${page}`);
      if (!res.ok) throw new Error("Failed to fetch customers");
      return res.json();
    },
    placeholderData: (previousData) => previousData,
  });
}