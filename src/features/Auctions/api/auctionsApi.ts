import axiosDefaultRow from "@utils/axios/axiosDefaultRow";
import { errorHandler } from "@utils/axios/errorHandler";
import type { TAuctionsResponse } from "../types";
import { AUCTIONS_API } from "@utils/apis";

export const auctionsApi = {
  getAuctions: async (
    cityId: number,
    auctionType: string,
    categoryId: number,
    page: number = 1
  ): Promise<TAuctionsResponse> => {
    try {
      const { data } = await axiosDefaultRow.get<TAuctionsResponse>(
        `${AUCTIONS_API.auctions}?city_id=${cityId || ""}&auctions_type=${auctionType || ""
        }&category_id=${categoryId || ""}&page=${page}`
      );
      return data;
    } catch (error) {
      throw errorHandler(error);
    }
  },
};
