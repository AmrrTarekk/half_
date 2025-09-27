import Cookies from "js-cookie";

export const logoutCookies = () => {
  localStorage?.removeItem("nafath_verified");
  Cookies.remove("user");
  Cookies.remove("token");
};
