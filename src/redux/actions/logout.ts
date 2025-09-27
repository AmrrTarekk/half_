import { logoutHandler } from "@redux/reducers/login";
import { store } from "@redux/store";

export const logout = () => {
  store.dispatch(logoutHandler());
};
