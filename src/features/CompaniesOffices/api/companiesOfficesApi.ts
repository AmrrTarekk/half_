import { COMPANIES_OFFICES_API } from "@utils/apis";
import axiosDefaultRow from "@utils/axios/axiosDefaultRow";
import { errorHandler } from "@utils/axios/errorHandler";
import type { TCompaniesOfficesResponse } from "../type";

export const companiesOfficesApi = {
  getCompaniesOffices: async (
    lat: number,
    long: number
  ): Promise<TCompaniesOfficesResponse> => {
    try {
      const { data } = await axiosDefaultRow.get(
        `${COMPANIES_OFFICES_API.companiesOffices}?lat=${lat}&long=${long}`
      );
      return data;
    } catch (error) {
      throw errorHandler(error);
    }
  },
};
