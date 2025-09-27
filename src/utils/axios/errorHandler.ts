import { logoutHandler } from "@redux/reducers/login";
import { store } from "@redux/store";

export function errorHandler(error: any) {
  let errorSchema: ErrorResponse = {
    message: "",
    code: 0,
  };
  if (error?.response?.status) {
    // The request was made and the server responded with a status code that falls out of the range of 2xx
    const arrStatusCodes = [401, 403, 407];
    if (arrStatusCodes.includes(error.response.status)) {
      store.dispatch(logoutHandler());

      errorSchema = {
        ...errorSchema,
        message: error.response.data.message || "You are logged out.",
        code: error.response.status,
      };

      // clearDashboardToken();
      return errorSchema;
    }

    if (error.response.status === 409) {
      errorSchema = {
        ...error.response.data.data,
        message: error.response.data.message || "409",
        code: error.response.status,
      };

      return errorSchema;
    }

    // update version of app
    if (error.response.status === 428) {
      errorSchema = {
        ...errorSchema,
        message:
          error.response.data.message ||
          "you're using an old version of app and logged out",
        code: error.response.status,
      };
      // clearDashboardToken();
      return errorSchema;
    }

    // The request was made and the server responded with a status code
    // that falls out of the range of 2xx
    errorSchema = {
      ...errorSchema,
      code: error.response.status,
      message: error.response.data?.message || "",
      ...(error.response.data || {}),
    };
  } else if (error.request) {
    // The request was made but no response was received
    // `error.request` is an instance of XMLHttpRequest in the browser and an instance of
    // http.ClientRequest in node.js
    errorSchema = {
      ...errorSchema,
      message: "Something went wrong with the request",
      code: 500,
    };
  } else {
    // Something happened in setting up the request that triggered an Error
    errorSchema = {
      ...errorSchema,
      code: error.code || 500,
      message: error.message || "Internal Server Error",
      ...(error.response?.data || {}),
    };
  }

  return errorSchema;
}
