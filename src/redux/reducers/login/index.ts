import { logoutCookies } from "@features/authentications/logoutHandler";
import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import Cookies from "js-cookie";

const userCookie = Cookies.get("user");
const tokenCookie = Cookies.get("token");

type StateType = {
  isLoggedIn: boolean;
  forgotPasswordEmail: string;
  forgotPasswordCode: string;
  registerInfo: {
    type: string;
  };
  user_info: {
    id: number;
    name: string;
    account_type: string;
    email: string;
    phone: string;
    logo: string;
    mediator: string;
    subscription_type: string;
  };
};

const initialState: StateType = {
  isLoggedIn: tokenCookie ? true : false,
  forgotPasswordEmail: "",
  forgotPasswordCode: "",
  registerInfo: {
    type: "",
  },
  user_info: userCookie
    ? JSON.parse(userCookie)
    : {
        id: "",
        name: "",
        account_type: "",
        email: "",
        phone: "",
        logo: "",
        mediator: "",
        subscription_type: "",
      },
};

const loginReducer = createSlice({
  name: "login",
  initialState,
  reducers: {
    loginHandler: (
      state,
      {
        payload,
      }: PayloadAction<{ user: StateType["user_info"]; token: string }>
    ) => {
      state.isLoggedIn = true;
      state.user_info = payload.user;
      Cookies.set("user", JSON.stringify(payload.user));
      Cookies.set("token", payload.token);
    },
    forgotPasswordEmailHandler: (
      state,
      { payload }: PayloadAction<{ email: string }>
    ) => {
      state.forgotPasswordEmail = payload.email;
    },
    forgotPasswordCodeHandler: (
      state,
      { payload }: PayloadAction<{ code: string }>
    ) => {
      state.forgotPasswordCode = payload.code;
    },
    registerInfoHandler: (state, { payload }: PayloadAction<string>) => {
      state.registerInfo.type = payload;
    },
    userInfoHandler: (state, { payload }: PayloadAction<any>) => {
      state.user_info = payload;
    },
    logoutHandler: (state) => {
      state.isLoggedIn = false;
      state.user_info = {} as StateType["user_info"];
      logoutCookies();
    },
    updateUserInfoHandler: (state, { payload }: PayloadAction<any>) => {
      state.user_info = {
        ...state.user_info,
        ...payload,
      };
    },
  },
});

export const {
  loginHandler,
  forgotPasswordEmailHandler,
  forgotPasswordCodeHandler,
  registerInfoHandler,
  userInfoHandler,
  logoutHandler,
  updateUserInfoHandler,
} = loginReducer.actions;

export default loginReducer.reducer;
