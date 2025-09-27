type ErrorResponse = {
  code: number;
  message: string;
};

interface TCity {
  id: number;
  name: string;
  logo: string;
  latitude: string;
  longitude: string;
  created_at: string;
  updated_at: string;
}

interface TAdvertisement {
  advertisment_id: number;
  is_favorite: boolean;
  id: number;
  public: number;
  user_id: number;
  type: string;
  category_id: number;
  city_id: number;
  neighbourhood_id: number;
  price: number;
  location: string;
  lat: string | null;
  long: string | null;
  total_area: string;
  real_estate_age: string;
  real_estate_age_number: number | null;
  real_estate_property: string;
  description: string;
  bedrooms_number: number;
  bathrooms_number: number;
  reception_and_sitting_rooms_number: number;
  street_width: string;
  surrounding_streets_number: number;
  real_estate_front: string;
  created_at: string;
  updated_at: string;
  status: string;
  pending_by: number | null;
  advertisement_number: string;
  images: Array<{
    id: number;
    advertisement_id: number;
    path: string;
    created_at: string;
    updated_at: string;
  }>;
  city: TCity;
  user: TUser;
  category: {
    id: number;
    name: string;
    created_at: string;
    updated_at: string;
  };
  neighbourhood: {
    id: number;
    city_id: number;
    name: string;
    created_at: string;
    updated_at: string;
  };
}

interface TUser {
  id: number;
  mediator_id: number | null;
  name: string;
  email: string;
  account_type: string;
  email_verified_at: string | null;
  phone: string;
  subscription_type: string | null;
  whatsapp_phone: string | null;
  logo: string | null;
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
  provider_id: string | null;
  created_at: string;
  updated_at: string;
}

interface TAuction {
  id: number;
  user_id: number;
  video_path: string;
  city_id: number;
  type: "بيع" | "شراء";
  auctions_type: "مزاد تجاري" | "مزاد إنفاذ";
  category_id: number;
  area: string;
  starting_date: string;
  ending_date: string;
  auction_link: string;
  notes: string;
  created_at: string;
  updated_at: string;
  images: {
    id: number;
    auction_id: number;
    image_path: string;
    created_at: string;
    updated_at: string;
  }[];
  city: TCity;
  user: TUser;
}

interface TCompany {
  id: number;
  mediator_id: number | null;
  name: string;
  email: string;
  account_type: string;
  email_verified_at: string | null;
  phone: string;
  subscription_type: string | null;
  whatsapp_phone: string | null;
  logo: string | null;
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
  provider_id: string | null;
  created_at: string;
  updated_at: string;
  lat: string;
  long: string;
  distance: number;
  distance_km: number;
  no_location: number;
  not_real_estate: number;
  rating?: number; // Optional rating field for UI
}

interface TNotification {
  id: number;
  user_id: number;
  title: string;
  message: string;
  created_at: string;
  updated_at: string;
  unseen: number;
}
