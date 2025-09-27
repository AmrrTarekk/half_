import { store } from "@redux/store";

const isCompanyUser = () => {
  return store.getState().Login.user_info.account_type === "company";
};

export default isCompanyUser;
