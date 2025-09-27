import { errorHandler } from "@utils/axios/errorHandler";
import type { TViewAdvertisement } from "../types";
import { ADVERTISEMENT_API } from "@utils/apis";
import axiosDefaultRow from "@utils/axios/axiosDefaultRow";

export const viewAdvertisementApi = {
  getViewAdvertisement: async (id: number): Promise<TViewAdvertisement> => {
    try {
      const { data } = await axiosDefaultRow.get(
        `${ADVERTISEMENT_API.viewAdvertisement}/${id}`
      );
      return data;
    } catch (error) {
      throw errorHandler(error);
    }
  },
};
