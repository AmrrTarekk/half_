import axiosDefaultRow from "@utils/axios/axiosDefaultRow";
import { NOTIFICATIONS_API } from "@utils/apis";
import { errorHandler } from "@utils/axios/errorHandler";
import type { TNotificationsResponse } from "../type";

export const notificationsApi = {
  getNotifications: async (id: number): Promise<TNotificationsResponse> => {
    try {
      const { data } = await axiosDefaultRow.get<TNotificationsResponse>(
        `${NOTIFICATIONS_API.notifications}/${id}`
      );
      return data;
    } catch (error) {
      throw errorHandler(error);
    }
  },
};
