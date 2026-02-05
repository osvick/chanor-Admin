import { useQuery } from "@tanstack/react-query";

export const useCustomers = (page: number) => {
  return useQuery({
    queryKey: ["customers", page],
    queryFn: async () => {
      const response = await fetch(`/api/supervisors/customers?page=${page}`);
      if (!response.ok) throw new Error("Failed to fetch customers");
      return response.json();
    },
  });
};