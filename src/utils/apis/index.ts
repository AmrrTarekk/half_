// import { getDomain } from "@helpers/getDomain";

// TODO : change the domain
export const BASE_URL = `${import.meta.env.VITE_REACT_APP_BASE_URL}/api`;

export enum AUTH_API {
  login = "/auth/login",
  register = "/auth/register",
  forgotPassword = "/auth/forget-password",
  resetPassword = "/auth/reset-password",
  checkOtp = "/auth/checkOpt",
  changePassword = "/users/update-user-password",
  editProfile = "/users/update-profile",
  deleteAccount = "/users/destroy",
  nafathLogin = "/nafath/login",
}

export enum HOME_API {
  home = "/home",
}

export enum CITIES_API {
  cities = "/cities",
  getCitiesPaginated = "/getCitiesPaginated",
}

export enum FAVORITES_API {
  favorites = "/favorites",
  addToFavorites = "/favorites/store",
}

export enum AUCTIONS_API {
  auctions = "/auctions",
}

export enum SEARCH_API {
  search = "/advertisements/search",
}

export enum COMPANIES_OFFICES_API {
  companiesOffices = "/nearby-users",
}

export enum NOTIFICATIONS_API {
  notifications = "/notifications/user",
}

export enum ACCOUNT_API {
  getUserInfo = "/user",
  contactUs = "/contact-us",
  supportStore = "/supports/store",
}

export enum ADVERTISEMENT_API {
  viewAdvertisement = "/advertisements",
  depositBonds = "/upload/bonds",
  mapAdvs = "/advertisements/get-advertisements-for-map",
}

export enum COMPANY_API {
  myAdvertisements = "/advertisements/user",
  deleteAdvertisement = "/advertisements",
  myAuctions = "/my-auctions/active",
  deleteAuction = "/auctions",
  companyLocation = "/company-location",
  reserveAdvertisement = "/company-or-office-purchase-desired",
  activateAdvertisement = "/advertisements/setAdv",
}

export enum BONDS_API {
  myBonds = "/deposit-bonds",
  receivedBonds = "/show/bonds",
}