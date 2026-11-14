import dayjs from "dayjs";
import utc from "dayjs/plugin/utc";
import timezone from "dayjs/plugin/timezone";
import "dayjs/locale/vi";

export const APP_TIME_ZONE = "Asia/Ho_Chi_Minh";

dayjs.extend(utc);
dayjs.extend(timezone);
dayjs.locale("vi");
dayjs.tz.setDefault(APP_TIME_ZONE);

// Native Date has no default timezone. Use this helper for app calendar values.
// Strings without an offset are interpreted in the application's timezone.
export function appDate(value?: Date | string | number) {
  if (typeof value === "string" && !/(?:Z|[+-]\d{2}:?\d{2})$/i.test(value)) {
    return dayjs.tz(value, APP_TIME_ZONE);
  }
  return dayjs(value).tz(APP_TIME_ZONE);
}

export function parseDateInput(value: string): Date | null {
  if (!value) return null;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return new Date(NaN);
  const parsed = appDate(value);
  return parsed.isValid() && parsed.format("YYYY-MM-DD") === value
    ? parsed.toDate()
    : new Date(NaN);
}

export function formatDateInput(value: Date | null | undefined): string {
  return value && appDate(value).isValid() ? appDate(value).format("YYYY-MM-DD") : "";
}

export function parseApiDate(value: string | null | undefined): Date | null {
  if (!value) return null;
  const parsed = appDate(value);
  if (!parsed.isValid()) throw new Error("Ngày nhận từ máy chủ không hợp lệ");
  return parsed.toDate();
}

export function serializeApiDate(value: Date | null | undefined): string | null {
  if (value == null) return null;
  if (!appDate(value).isValid()) throw new Error("Ngày không hợp lệ");
  return appDate(value).format("YYYY-MM-DDTHH:mm:ss.SSSZ");
}

// Birthdays are calendar dates. The current API accepts a nullable DateTime,
// so send midnight without an offset rather than allowing a UTC date shift.
export function serializeBirthDay(value: Date | null | undefined): string | null {
  if (value == null) return null;
  if (!appDate(value).isValid()) throw new Error("Ngày sinh không hợp lệ");
  return `${formatDateInput(value)}T00:00:00`;
}
export function formatDateToString(value: Date | null | undefined): string {
  return value && appDate(value).isValid() ? appDate(value).format("DD/MM/YYYY HH:mm:ss") : "";
}