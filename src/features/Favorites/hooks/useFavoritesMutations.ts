import { useMutation, useQueryClient } from "@tanstack/react-query";
import axiosDefaultRow from "@utils/axios/axiosDefaultRow";
import { FAVORITES_API } from "@utils/apis";
import { errorHandler } from "@utils/axios/errorHandler";

export function useFavoritesMutations() {
  const queryClient = useQueryClient();

  const addToFavorites = useMutation({
    mutationFn: async (advertisementId: number) => {
      try {
        const response = await axiosDefaultRow.post(
          `${FAVORITES_API.addToFavorites}`,
          {
            advertisement_id: advertisementId,
          }
        );
        return response.data;
      } catch (error) {
        throw errorHandler(error);
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["favorites"] });
    },
  });

  const removeFromFavorites = useMutation({
    mutationFn: async (advertisementId: number) => {
      try {
        const response = await axiosDefaultRow.delete(
          `${FAVORITES_API.favorites}/${advertisementId}/destroy`
        );
        return response.data;
      } catch (error) {
        throw errorHandler(error);
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["favorites"] });
    },
  });

  return {
    addToFavorites,
    removeFromFavorites,
  };
}
