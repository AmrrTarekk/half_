export const getDomain = () => {
  const host = window.location.hostname.split(".").at(-1);
  const domain = process.env.NODE_ENV === "development" ? "store" : host;
  return domain;
};
