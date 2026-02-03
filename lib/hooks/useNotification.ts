// app/_features/notifications/hooks/useNotifications.ts
import { useQuery } from "@tanstack/react-query";
import type { NotificationsResponse } from "../../app/_features/notifications/types";

export function useNotifications(page: number = 1) {
  return useQuery<NotificationsResponse>({
    queryKey: ["notifications", page],
    queryFn: async () => {
      const res = await fetch(`/api/general/notifications?page=${page}`);
      if (!res.ok) throw new Error("Failed to fetch notifications");
      return res.json();
    },
    placeholderData: (previousData) => previousData,
  });
}