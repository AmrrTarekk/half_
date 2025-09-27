import type { TCategory } from "@features/Favorites/types";

export type TAuctionsResponse = {
  data: {
    auctions: {
      current_page: number;
      data: TAuction[];
      last_page: number;
      total: number;
    };
    categories: TCategory[];
    cities: TCity[];
  };
};

export const AUCTIONS_TYPE = ["تجارى", "إنفاذ"];
