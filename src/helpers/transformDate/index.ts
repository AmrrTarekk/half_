export const transformDate = (date: Date) => {
  const newDate = new Date(date);
  const format: Intl.DateTimeFormatOptions = {
    day: "numeric",
    month: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "numeric",
    hour12: true,
  };

  return newDate.toLocaleDateString("en-US", format);
}; //  9/3/2024, 11:02 AM

export const convertTo12Hour = (time: string): string => {
  const [hours, minutes] = time.split(":").map(Number);
  const suffix = hours >= 12 ? "PM" : "AM";
  const adjustedHours = hours % 12 || 12; // Convert 0 to 12 for midnight
  return `${adjustedHours}:${minutes.toString().padStart(2, "0")} ${suffix}`;
}; //  9:00 PM

export const shortDate = (dateString: string): string => {
  const date = new Date(dateString);
  const options: Intl.DateTimeFormatOptions = {
    month: "short",
    day: "numeric",
  };
  return date.toLocaleDateString("en-US", options);
}; // Oct 11

export const changeDateFormat = (dateString: string): string => {
  const date = new Date(dateString);

  const month = date.getMonth() + 1; // Months are zero-indexed, so add 1
  const day = date.getDate(); // Get the day without leading zeros
  const year = date.getFullYear(); // Get the full year

  return `${day}/${month}/${year}`;
}; // 21/10/2022

export const checkEqualityDate = (date1: string, date2: string): boolean => {
  const d1 = new Date(date1);
  const d2 = new Date(date2);

  if (d2 > d1) {
    return true;
  }

  return false;
};

export function getTimeAgo(
  dateTime: any,
  t: (value: string) => string,
  language: string
): string | null {
  const moreThanWeekformatter = new Intl.DateTimeFormat(
    language === "ar" ? "ar-EG" : "en-US",
    {
      day: "numeric",
      month: "short",
    }
  );
  const formatter = new Intl.DateTimeFormat("en-US", {
    month: "numeric",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "numeric",
    hour12: true,
  });

  const date = new Date(formatter.format(new Date(dateTime)));
  let time = date.getTime();

  if (time < 1000000000000) {
    time *= 1000;
  }

  const now = Date.now();
  if (time > now || time <= 0) {
    return null;
  }

  const diff = now - time;
  const MINUTE_MILLIS = 60 * 1000;
  const HOUR_MILLIS = 60 * MINUTE_MILLIS;
  const DAY_MILLIS = 24 * HOUR_MILLIS;
  if (diff < MINUTE_MILLIS) {
    return t("just now");
  } else if (diff < 2 * MINUTE_MILLIS) {
    return t("a minute");
  } else if (diff < 50 * MINUTE_MILLIS) {
    const minutes = Math.round(diff / MINUTE_MILLIS);
    return `${minutes} ${t("minutes")}`;
  } else if (diff < 90 * MINUTE_MILLIS) {
    return t("an hour");
  } else if (diff < 24 * HOUR_MILLIS) {
    const hours = Math.round(diff / HOUR_MILLIS);
    return `${hours} ${t("hours")}`;
  } else if (diff < 48 * HOUR_MILLIS) {
    return t("yesterday");
  } else if (diff < 7 * DAY_MILLIS) {
    const days = Math.round(diff / DAY_MILLIS);
    return `${days} ${t("days")}`;
  } else {
    return moreThanWeekformatter.format(time);
  }
} // used in posts: see the posts to figure out the output format
