// import cookie from "js-cookie";

import Cookies from "js-cookie";

export function configRequestInterceptor(config: any) {
  try {
    config.headers.Authorization = "Bearer " + Cookies.get("token");

    return config;
  } catch (error) {
    console.error("error", error);
  }
}
