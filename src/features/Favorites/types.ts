export interface TFavoriteResponse {
  data: TFavoriteItem[];
  advertisement_ids: number[];
}

export interface TFavoriteItem {
  id: number;
  advertisement_id: number;
  user_id: number;
  created_at: string;
  updated_at: string;
  advertisement: TAdvertisement;
}

export interface TAdvertisementImage {
  id: number;
  advertisement_id: number;
  path: string;
  created_at: string;
  updated_at: string;
}

export interface TCity {
  id: number;
  name: string;
  logo: string;
  latitude: string;
  longitude: string;
  created_at: string;
  updated_at: string;
}

export interface TUser {
  id: number;
  mediator_id: number | null;
  name: string;
  email: string;
  account_type: string;
  email_verified_at: string | null;
  phone: string;
  subscription_type: string | null;
  whatsapp_phone: string | null;
  logo: string;
  city: string | null;
  location: string | null;
  val_certification: string;
  other_certifications: string;
  website_url: string | null;
  commercial_register: string;
  manager_name: string | null;
  social_media_url: string | null;
  twitter_url: string | null;
  instagram_url: string | null;
  snapchat_url: string | null;
  branches: string | null;
  neighborhood: string | null;
  service_type: string | null;
  provider_name: string | null;
  provider_id: number | null;
  created_at: string;
  updated_at: string;
}

export interface TCategory {
  id: number;
  name: string;
  created_at: string;
  updated_at: string;
}

export interface TNeighbourhood {
  id: number;
  city_id: number;
  name: string;
  created_at: string;
  updated_at: string;
}
