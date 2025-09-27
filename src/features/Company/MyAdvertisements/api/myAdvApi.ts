import { store } from "@redux/store";
import { COMPANY_API } from "@utils/apis";
import axiosDefaultRow from "@utils/axios/axiosDefaultRow";
import { errorHandler } from "@utils/axios/errorHandler";
import type { TMyAdvResponse } from "../types";

export const myAdvApi = {
  getMyAdv: async (): Promise<TMyAdvResponse> => {
    try {
      const { data } = await axiosDefaultRow.get(
        `${COMPANY_API.myAdvertisements}/${store.getState().Login.user_info.id}`
      );
      return data;
    } catch (error) {
      throw errorHandler(error);
    }
  },
  deleteAdv: async (id: string): Promise<void> => {
    try {
      await axiosDefaultRow.delete(`${COMPANY_API.deleteAdvertisement}/${id}`);
    } catch (error) {
      throw errorHandler(error);
    }
  },
  reserveAdv: async (id: string): Promise<void> => {
    try {
      await axiosDefaultRow.post(`${COMPANY_API.reserveAdvertisement}`, {
        advertisement_id: id,
      });
    } catch (error) {
      throw errorHandler(error);
    }
  },
  activateAdv: async (id: string): Promise<void> => {
    try {
      await axiosDefaultRow.post(`${COMPANY_API.activateAdvertisement}`, {
        id: id,
      });
    } catch (error) {
      throw errorHandler(error);
    }
  },
};
