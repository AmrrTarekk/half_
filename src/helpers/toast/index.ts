export const editDispalyedMessage = (
  message: string,
  errors: { [key: string]: string[] }
) => {
  return `${message}\n${Object.values(errors).join("\n")}`;
};
