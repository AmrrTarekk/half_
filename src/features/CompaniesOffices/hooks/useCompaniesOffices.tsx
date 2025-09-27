import { useQuery } from "@tanstack/react-query";
import { companiesOfficesApi } from "../api/companiesOfficesApi";

const COMPANIES_OFFICES_QUERY_KEY = "companiesOffices";

function useCompaniesOffices({ lat, long }: { lat: number; long: number }) {
  return useQuery({
    queryKey: [COMPANIES_OFFICES_QUERY_KEY, lat, long],
    queryFn: () => companiesOfficesApi.getCompaniesOffices(lat, long),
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

export default useCompaniesOffices;
