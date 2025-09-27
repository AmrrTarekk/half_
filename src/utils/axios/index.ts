import axios from "axios";
import { errorHandler } from "./errorHandler";
import { BASE_URL } from "@utils/apis";
import { configRequestInterceptor } from "./configRequestInterceptor";

const axiosDefault = axios.create({
  baseURL: BASE_URL,
  transformRequest: function (body) {
    const formData = new FormData();
    for (const key in body) {
      formData.append(key, body[key]);
    }
    return formData;
  },
});

axiosDefault.interceptors.request.use(
  function (config) {
    return configRequestInterceptor(config);
  },
  function (error) {
    return Promise.reject(error);
  }
);

axiosDefault.interceptors.response.use(
  function (response) {
    return response;
  },
  function (error) {
    return Promise.reject(errorHandler(error));
  }
);

export default axiosDefault;

// usage:

// const {data } = await axiosDefault.get("/api/v1/users")

// const {data} = await axiosDefault.post("/api/v1/users", {
//   name: "John Doe",
//   email: "john.doe@example.com",
//   password: "password",
// });
