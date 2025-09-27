import { useQuery } from "@tanstack/react-query";
import { cityByIdApi } from "../api/cityByIdApi";

const CITY_BY_ID_QUERY_KEY = "cityById";

function useCityById({
  id,
  type,
  categoryId,
  cityId,
  neighbourhoodId,
  price,
  total_area,
}: {
  id: number;
  type: string;
  categoryId: number;
  cityId?: number;
  neighbourhoodId?: number;
  price?: string;
  total_area?: string;
}) {
  return useQuery({
    queryKey: [CITY_BY_ID_QUERY_KEY, id, type, categoryId, cityId, neighbourhoodId, price, total_area],
    queryFn: () => cityByIdApi.getCityById(id, type, categoryId, cityId, neighbourhoodId, price, total_area),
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

export default useCityById;
