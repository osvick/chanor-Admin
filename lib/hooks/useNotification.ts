import { useQuery, keepPreviousData } from "@tanstack/react-query";
import { getNotifications } from "../api/notifications"; // ✅ Import the correct name

export const useNotifications = (limit = 10) => {
  return useQuery({
    queryKey: ["notifications", limit],
    // ✅ Use the imported function here
    queryFn: () => getNotifications(limit), 
    placeholderData: keepPreviousData,
  });
};