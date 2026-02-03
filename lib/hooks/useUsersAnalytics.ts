import { useQuery } from "@tanstack/react-query";
import { getUsersAnalytics } from "@/lib/api/analytics";
import type { UsersResponse } from "@/app/_features/user-view/types";
import type { Period } from "@/lib/types/period";

export function useUsersAnalytics(
  period: Period,
  page: number,
  limit = 10,
  search = ""
) {
  return useQuery<UsersResponse>({
    queryKey: ["users", period, page, limit, search],

    queryFn: async () => {
      const res = await getUsersAnalytics({period, page, limit, search});

      // We include 'page' here to match the UsersResponse type requirements
      return {
        users: res.users,
        total: res.total,
        page: page, 
      };
    },

    placeholderData: (previousData) => previousData,
  });
}