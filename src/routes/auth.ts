export enum AUTH_ROUTES {
  auth = "/auth",
  // login
  login = `${AUTH_ROUTES.auth}/login`,
  forgotPassword = `${AUTH_ROUTES.auth}/forgot-password`,
  forgotPasswordOTP = `${AUTH_ROUTES.forgotPassword}/otp`,
  resetPassword = `${AUTH_ROUTES.auth}/reset-password`,


  // register
  register = `${AUTH_ROUTES.auth}/choose-account`, // step = 1
  registerClient = `${AUTH_ROUTES.auth}/register-as-client`, // step = 2
  registerCompany = `${AUTH_ROUTES.auth}/register-as-company`, // step = 3
}
