export interface ErrorResponse extends Error {
  errors: { [key: string]: string[] };
}

export const catchAsync = (
  fn: any,
  errFn: (err: ErrorResponse) => void = () => { },
  finallyFn: () => void = () => { }
) => {
  return (req: any) => {
    return Promise.resolve(fn(req))
      .catch((err: ErrorResponse) => {
        errFn(err);
        // Don't re-throw the error to prevent Formik from resetting the form
        return Promise.resolve();
      })
      .finally(() => {
        finallyFn();
      });
  };
};
