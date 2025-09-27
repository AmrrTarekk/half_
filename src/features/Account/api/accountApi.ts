import { ACCOUNT_API } from "@utils/apis";
import axiosDefaultRow from "@utils/axios/axiosDefaultRow";
import { errorHandler } from "@utils/axios/errorHandler";
import type { TContactUsResponse, TUserInfoResponse } from "../types";
import Cookies from "js-cookie";
import { updateUserInfo } from "@redux/actions/userInfoUpdate";

export const accountApi = {
  getUserInfo: async (): Promise<TUserInfoResponse> => {
    try {
      const { data } = await axiosDefaultRow.get(ACCOUNT_API.getUserInfo);
      const userInfo = Cookies.get("user")
        ? JSON.parse(Cookies.get("user") as string)
        : null;
      const newUserInfo = {
        ...userInfo,
        email: data.email,
        phone: data.phone,
        name: data.name,
      };
      Cookies.set("user", JSON.stringify(newUserInfo));
      updateUserInfo(newUserInfo);
      return data;
    } catch (error) {
      throw errorHandler(error);
    }
  },
  contactUs: async (): Promise<TContactUsResponse> => {
    try {
      const { data } = await axiosDefaultRow.get(ACCOUNT_API.contactUs);
      return data;
    } catch (error) {
      throw errorHandler(error);
    }
  },
};
