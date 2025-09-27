import { ADVERTISEMENT_API } from "@utils/apis";
import axiosDefaultRow from "@utils/axios/axiosDefaultRow";
import { errorHandler } from "@utils/axios/errorHandler";
import type { MapAdvResponse } from "../types";

export const mapApi = {
    getMapAdvs: async (cityId?: string): Promise<MapAdvResponse> => {
        try {
            const url = cityId && cityId.trim() !== ''
                ? `${ADVERTISEMENT_API.mapAdvs}?city_id=${cityId}`
                : ADVERTISEMENT_API.mapAdvs;

            const response = await axiosDefaultRow.post(url);
            return response.data;
        } catch (error) {
            throw errorHandler(error);
        }
    }
}