import { loginHandler } from "@redux/reducers/login";
import { store } from "@redux/store";

const dispatch = store.dispatch;

export const initiateUserSession = (data: any) => {
  dispatch(
    loginHandler({
      user: data.data,
      token: data.token,
    })
  );
};
