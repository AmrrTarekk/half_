import { useQuery } from "@tanstack/react-query";
import { notificationsApi } from "../api/notificationsApi";
import { useAppSelector } from "@redux/store";

export const NOTIFICATIONS_QUERY_KEY = "notifications";

export function useNotifications() {
  const { user_info } = useAppSelector((state) => state.Login);
  return useQuery({
    queryKey: [NOTIFICATIONS_QUERY_KEY],
    queryFn: () => notificationsApi.getNotifications(user_info.id),
    retry: (failureCount, error: { code: number; message: string }) => {
      //   Don't retry on 401/403 errors
      if (error.code === 401 || error.code === 403 || error.code === 407) {
        return false;
      }
      // Retry up to 3 times for other errors
      return failureCount < 3;
    },
  });
}
