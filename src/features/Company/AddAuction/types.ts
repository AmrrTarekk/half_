export interface TCreateAuctionFormData {
  categories: {
    id: number;
    name: string;
  }[];
  cities: {
    id: number;
    name: string;
    latitude: number;
    longitude: number;
    logo: string;
  }[];
  neighbourhoods: {
    id: number;
    name: string;
    latitude: number;
    longitude: number;
  }[];
}
