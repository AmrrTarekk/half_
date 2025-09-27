import { updateUserInfoHandler } from "@redux/reducers/login";
import { store } from "@redux/store";

export const updateUserInfo = (userInfo: {
  id: number;
  name: string;
  account_type: string;
  email: string;
  phone: string;
  logo: string;
  mediator: string;
  subscription_type: string;
}) => {
  store.dispatch(updateUserInfoHandler(userInfo));
};
