export interface TContactUsResponse {
  status: string;
  data: {
    email: string;
    phone: string;
    notes: string;
  }[];
}

export interface TUserInfoResponse {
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
