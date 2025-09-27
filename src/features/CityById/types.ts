export interface CityByIdResponse {
  city: {
    id: number;
    name: string;
    logo: string;
    latitude: string;
    longitude: string;
    created_at: string;
    updated_at: string;
  };
  advertisements: {
    data: TAdvertisement[];
    current_page: number;
    per_page: number;
    total: number;
  };
  categories: Array<{
    id: number;
    name: string;
  }>;
  cities: TCity[];
}
