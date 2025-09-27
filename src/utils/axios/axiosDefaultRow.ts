import axios from "axios";
import { configRequestInterceptor } from "./configRequestInterceptor";
import { errorHandler } from "./errorHandler";
import { BASE_URL } from "@utils/apis";

const axiosDefaultRow = axios.create({
  baseURL: BASE_URL,
});

axiosDefaultRow.interceptors.request.use(
  function (config) {
    return configRequestInterceptor(config);
  },
  function (error) {
    console.error("error", error);
    return Promise.reject({
      message: "Something went wrong",
      code: 500,
      data: {},
    });
  }
);

axiosDefaultRow.interceptors.response.use(
  function (response) {
    return response;
  },
  function (error) {
    return Promise.reject(errorHandler(error));
  }
);

export default axiosDefaultRow;
