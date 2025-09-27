import { useQuery } from "@tanstack/react-query";
import axiosDefaultRow from "@utils/axios/axiosDefaultRow";

type Neighbourhood = {
    id: number;
    name: string;
    latitude: number;
    longitude: number;
};

type NeighbourhoodsResponse = {
    neighbourhoods: Neighbourhood[];
    current_page: number;
    per_page: number;
    total: number;
};

const NEIGHBOURHOODS_QUERY_KEY = "neighbourhoods";

function useNeighbourhoods(cityId: number | null) {
    return useQuery({
        queryKey: [NEIGHBOURHOODS_QUERY_KEY, cityId],
        queryFn: async (): Promise<NeighbourhoodsResponse> => {
            if (!cityId) {
                return { neighbourhoods: [], current_page: 1, per_page: 10, total: 0 };
            }
            const { data } = await axiosDefaultRow.get(
                `/neighbourhoods/by-city/${cityId}?page=1`
            );
            return data;
        },
        enabled: !!cityId,
        retry: (failureCount, error: { code: number; message: string }) => {
            if (error.code === 401 || error.code === 403 || error.code === 407) {
                return false;
            }
            return failureCount < 3;
        },
    });
}

export default useNeighbourhoods; 