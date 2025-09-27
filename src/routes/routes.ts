export enum HOME_ROUTES {
  home = "/",
  search = "/search",
  cities = "/cities",
  cityById = "/cities/:id",
  favourites = "/favourites",
  auctions = "/auctions",
  companies_offices = "/companies-offices",
  notifications = "/notifications",
  map = "/map",
  view_advertisement = "/view-advertisement",
  privacy_policy = "/privacy-policy",
  bonds = "/bonds",
}

export enum ACCOUNT_ROUTES {
  account = "/account",
  changePassword = "/account/change-password",
  editProfile = "/account/edit-profile",
  deleteAccount = "/account/delete",
  contactUs = "/account/contact-us",
  support = "/account/support",
  chat = "/account/chat",
}

export enum COMPANY_ROUTES {
  myAdvertisements = "/my-advertisements",
  myAuctions = "/my-auctions",
  addAuction = "/add-auction",
  addAdvertisement = "/add-advertisement",
  companyLocation = "/company-location",
}

export enum NAFATH_ROUTES {
  nafathAds = "/nafath-ads",
  nafathAuctions = "/nafath-auctions",
}