import { useQuery } from "@tanstack/react-query";
import { bondsApi } from "../api/bondsApi";

const BONDS_QUERY_KEY = "bonds";

function useGetBonds({
    bondType,
}: {
    bondType: string;
}) {
    return useQuery({
        queryKey: [BONDS_QUERY_KEY, bondType],
        queryFn: () => bondsApi.getBonds(bondType),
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

export default useGetBonds;
