import { cookies } from "next/headers";
import {
  DEFAULT_DAY_RANGE,
  defaultDayRangeCookieName,
  smoothChartsCookieName,
  maxTimeUnitCookieName,
  DEFAULT_MAX_TIME_UNIT,
  wrapped2026CookieName,
} from "./constants";
import { isDayRange, TimeUnit } from "./dateUtils";

export const getPreferences = () => {
  const uncheckedDefaultDayRange = cookies().get(
    defaultDayRangeCookieName,
  )?.value;
  const defaultDayRange = isDayRange(uncheckedDefaultDayRange)
    ? uncheckedDefaultDayRange
    : undefined;
  const smoothCharts =
    (cookies().get(smoothChartsCookieName)?.value || "true") === "true";
  const maxTimeUnit =
    cookies().get(maxTimeUnitCookieName)?.value || DEFAULT_MAX_TIME_UNIT;
  const wrapped2026Hidden =
    cookies().get(wrapped2026CookieName)?.value === "true";

  return {
    dayRange: defaultDayRange ?? DEFAULT_DAY_RANGE,
    smoothCharts,
    maxTimeUnit: maxTimeUnit as unknown as TimeUnit,
    wrapped2026Hidden,
  };
};
