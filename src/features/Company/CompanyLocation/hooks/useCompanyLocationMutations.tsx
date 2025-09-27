import { useMutation, useQueryClient } from "@tanstack/react-query";
import { companyLocationApi } from "../api/companyLocationApi";
import { COMPANY_LOCATION_QUERY_KEY } from "./useGetCompanyLocation";

export function useCompanyLocationMutations() {
    const queryClient = useQueryClient();

    const createLocation = useMutation({
        mutationFn: (locationData: { lat: number; lng: number }) =>
            companyLocationApi.createCompanyLocation(locationData),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: [COMPANY_LOCATION_QUERY_KEY] });
        },
    });

    const updateLocation = useMutation({
        mutationFn: (locationData: { lat: number; lng: number }) =>
            companyLocationApi.createCompanyLocation(locationData),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: [COMPANY_LOCATION_QUERY_KEY] });
        },
    });


    return {
        createLocation,
        updateLocation,
    };
} 