import axiosDefaultRow from "@utils/axios/axiosDefaultRow";
import { useEffect, useState } from "react";

export default function useFetchData<t>(
  url: string,
  delay = 100,
  canRequest = true
) {
  const [data, setData] = useState<t>();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState({ code: 0, message: "" });

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    if (!canRequest) return;

    const cleanUp = setTimeout(() => {
      axiosDefaultRow
        .get(url.replaceAll("undefined", ""), {
          signal: controller.signal,
        })
        .then(({ data }) => {
          setData(data.data ? data.data : data);
          setError((prev) => ({ ...prev, code: 0, message: "" }));
          setLoading(false);
        })
        .catch((err) => {
          if (
            err.message === "cancelled" ||
            (err.code === 500 && !err.message.includes("Internal Server Error"))
          )
            return;
          setLoading(false);
          setError({ code: err.code, message: err.message });
        });
    }, delay);
    return () => {
      clearTimeout(cleanUp);
      controller.abort();
    };
  }, [canRequest, delay, url]);

  return { data, loading, error, setData };
}
