import { SEARCH_API } from "@utils/apis";
import axiosDefaultRow from "@utils/axios/axiosDefaultRow";
import { errorHandler } from "@utils/axios/errorHandler";
import type { TSearchResult } from "../types";

export const searchApi = {
  searchResults: async (searchInput: string): Promise<TSearchResult> => {
    try {
      const { data } = await axiosDefaultRow.post(SEARCH_API.search, {
        search_input: searchInput,
      });
      return data;
    } catch (error) {
      throw errorHandler(error);
    }
  },
};
