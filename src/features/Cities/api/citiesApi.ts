import axiosDefaultRow from "@utils/axios/axiosDefaultRow";
import { CITIES_API } from "@utils/apis";
import { errorHandler } from "@utils/axios/errorHandler";
import type { CitiesResponse } from "../types";

export const citiesApi = {
  getCities: async (page: number, search: string): Promise<CitiesResponse> => {
    try {
      const { data } = await axiosDefaultRow.get<CitiesResponse>(
        `${CITIES_API.getCitiesPaginated}?page=${page}&search=${search}`
      );
      return data;
    } catch (error) {
      throw errorHandler(error);
    }
  },
};
