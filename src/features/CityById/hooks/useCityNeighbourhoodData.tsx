import { useQuery } from "@tanstack/react-query";
import axiosDefaultRow from "@utils/axios/axiosDefaultRow";
import { CITIES_API } from "@utils/apis";

type City = {
    id: number;
    name: string;
    latitude: number;
    longitude: number;
    logo: string;
};

type Neighbourhood = {
    id: number;
    name: string;
    latitude: number;
    longitude: number;
};

type CitiesResponse = {
    cities: City[];
    current_page: number;
    per_page: number;
    total: number;
};

type NeighbourhoodsResponse = {
    neighbourhoods: Neighbourhood[];
    current_page: number;
    per_page: number;
    total: number;
};

const CITIES_QUERY_KEY = "cities";

function useCityNeighbourhoodData() {
    // Fetch cities
    const {
        data: citiesData,
        isLoading: citiesLoading,
        error: citiesError,
    } = useQuery({
        queryKey: [CITIES_QUERY_KEY],
        queryFn: async (): Promise<CitiesResponse> => {
            const { data } = await axiosDefaultRow.get(
                `${CITIES_API.getCitiesPaginated}?page=1&search=`
            );
            return data;
        },
        retry: (failureCount, error: { code: number; message: string }) => {
            if (error.code === 401 || error.code === 403 || error.code === 407) {
                return false;
            }
            return failureCount < 3;
        },
    });

    // Fetch neighbourhoods by city
    const fetchNeighbourhoods = async (cityId: number): Promise<NeighbourhoodsResponse> => {
        const { data } = await axiosDefaultRow.get(
            `/neighbourhoods/by-city/${cityId}?page=1`
        );
        return data;
    };

    return {
        cities: citiesData?.cities || [],
        citiesLoading,
        citiesError,
        fetchNeighbourhoods,
    };
}

export default useCityNeighbourhoodData; 