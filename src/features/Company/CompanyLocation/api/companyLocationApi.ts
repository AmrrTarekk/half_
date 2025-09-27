import { store } from "@redux/store";
import { COMPANY_API } from "@utils/apis";
import axiosDefaultRow from "@utils/axios/axiosDefaultRow";
import { errorHandler } from "@utils/axios/errorHandler";
import type { CompanyLocation } from "../types";

export const companyLocationApi = {
    getCompanyLocation: async (): Promise<CompanyLocation> => {
        try {
            const response = await axiosDefaultRow.get(`${COMPANY_API.companyLocation}/${store.getState().Login.user_info.id}`);
            return response.data;
        } catch (error) {
            throw errorHandler(error);
        }
    },

    createCompanyLocation: async (locationData: { lat: number; lng: number }): Promise<CompanyLocation> => {
        try {
            const response = await axiosDefaultRow.post(COMPANY_API.companyLocation, {
                lat: locationData.lat,
                long: locationData.lng,
                user_id: store.getState().Login.user_info.id,
            });
            return response.data;
        } catch (error) {
            throw errorHandler(error);
        }
    },


}