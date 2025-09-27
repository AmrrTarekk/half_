import axiosDefaultRow from "@utils/axios/axiosDefaultRow";
import type { HomeResponse } from "../types";
import { HOME_API } from "@utils/apis";
import { errorHandler } from "@utils/axios/errorHandler";

export const homeApi = {
  getHome: async (): Promise<HomeResponse> => {
    try {
      const { data } = await axiosDefaultRow.get<HomeResponse>(
        `${HOME_API.home}`
      );
      return data;
    } catch (error) {
      throw errorHandler(error);
    }
  },
};
