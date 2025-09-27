import { useQuery } from "@tanstack/react-query";
import { mapApi } from "../api/mapApi";

const MAP_QUERY_KEY = "map";

function useGetMapAdvs(cityId?: string) {
    return useQuery({
        queryKey: [MAP_QUERY_KEY, cityId],
        queryFn: () => mapApi.getMapAdvs(cityId),
        placeholderData: (previousData) => previousData,
        retry: (failureCount, error: { code: number; message: string }) => {
            //   Don't retry on 401/403 errors
            if (error.code === 401 || error.code === 403 || error.code === 407) {
                return false;
            }
            // Retry up to 3 times for other errors
            return failureCount < 3;
        },
    });
}

export default useGetMapAdvs;
