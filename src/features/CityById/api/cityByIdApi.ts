import { CITIES_API } from "@utils/apis";
import axiosDefaultRow from "@utils/axios/axiosDefaultRow";
import type { CityByIdResponse } from "../types";
import { errorHandler } from "@utils/axios/errorHandler";

export const cityByIdApi = {
  getCityById: async (
    id: number,
    type: string,
    categoryId: number,
    cityId?: number,
    neighbourhoodId?: number,
    price?: string,
    total_area?: string
  ): Promise<CityByIdResponse> => {
    try {
      const params = new URLSearchParams({
        type,
        category_id: categoryId.toString(),
      });

      if (neighbourhoodId) {
        params.append('neighbourhood_id', neighbourhoodId.toString());
      }

      if (price) {
        params.append('price', price);
      }

      if (total_area) {
        params.append('total_area', total_area);
      }

      const { data } = await axiosDefaultRow.get(
        `${CITIES_API.cities}/${cityId || id}?${params.toString()}`
      );
      return data;
    } catch (error) {
      throw errorHandler(error);
    }
  },
};
