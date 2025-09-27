
import { COMPANY_API } from "@utils/apis";
import axiosDefaultRow from "@utils/axios/axiosDefaultRow";
import { errorHandler } from "@utils/axios/errorHandler";
import type { TMyAuctionsResponse } from "../types";

export const myAuctionsApi = {
  getMyAuctions: async (): Promise<TMyAuctionsResponse> => {
    try {
      const { data } = await axiosDefaultRow.get(
        `${COMPANY_API.myAuctions}`
      );
      return data;
    } catch (error) {
      throw errorHandler(error);
    }
  },
  deleteAuction: async (id: string): Promise<void> => {
    try {
      await axiosDefaultRow.delete(`${COMPANY_API.deleteAuction}/${id}`);
    } catch (error) {
      throw errorHandler(error);
    }
  },
};
