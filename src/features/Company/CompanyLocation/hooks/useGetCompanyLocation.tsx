import { useQuery } from "@tanstack/react-query";
import { companyLocationApi } from "../api/companyLocationApi";

export const COMPANY_LOCATION_QUERY_KEY = "companyLocation";

export function useGetCompanyLocation() {
    return useQuery({
        queryKey: [COMPANY_LOCATION_QUERY_KEY],
        queryFn: () => companyLocationApi.getCompanyLocation(),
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
