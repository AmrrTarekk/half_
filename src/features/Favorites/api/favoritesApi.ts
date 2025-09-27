import { errorHandler } from "@utils/axios/errorHandler";
import type { TFavoriteResponse } from "../types";
import axiosDefaultRow from "@utils/axios/axiosDefaultRow";
import { FAVORITES_API } from "@utils/apis";

export const favoritesApi = {
  getFavorites: async (): Promise<TFavoriteResponse> => {
    try {
      const response = await axiosDefaultRow.get<TFavoriteResponse>(
        `${FAVORITES_API.favorites}`
      );
      return response.data;
    } catch (error) {
      throw errorHandler(error);
    }
  },
};
