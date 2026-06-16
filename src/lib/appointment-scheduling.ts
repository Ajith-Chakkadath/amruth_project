export const APPOINTMENT_TIME_ZONE = "Asia/Dubai";

type ZonedParts = {
  year: number;
  month: number;
  day: number;
  hour: number;
  minute: number;
};

function getZonedParts(date: Date, timeZone: string): ZonedParts {
  const formatter = new Intl.DateTimeFormat("en-US", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
  const parts = formatter.formatToParts(date);
  const get = (type: Intl.DateTimeFormatPartTypes) =>
    Number(parts.find((part) => part.type === type)?.value ?? 0);

  return {
    year: get("year"),
    month: get("month"),
    day: get("day"),
    hour: get("hour"),
    minute: get("minute"),
  };
}

export function toDateKey(year: number, month: number, day: number): string {
  return `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

export function getTodayDateKey(timeZone = APPOINTMENT_TIME_ZONE): string {
  const parts = getZonedParts(new Date(), timeZone);
  return toDateKey(parts.year, parts.month, parts.day);
}

/** Month is 0-indexed (JS calendar style). */
export function getZonedTodayParts(timeZone = APPOINTMENT_TIME_ZONE) {
  const parts = getZonedParts(new Date(), timeZone);
  return {
    year: parts.year,
    month: parts.month - 1,
    date: parts.day,
  };
}

export function isPastDateKey(
  dateKey: string,
  timeZone = APPOINTMENT_TIME_ZONE,
): boolean {
  return dateKey < getTodayDateKey(timeZone);
}

export function parseTimeSlotToMinutes(slot: string): number | null {
  const match = slot.trim().match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
  if (!match) return null;

  let hours = Number(match[1]);
  const minutes = Number(match[2]);
  const meridiem = match[3].toUpperCase();

  if (meridiem === "PM" && hours !== 12) hours += 12;
  if (meridiem === "AM" && hours === 12) hours = 0;

  return hours * 60 + minutes;
}

export function isPastTimeSlot(
  dateKey: string | null | undefined,
  slot: string,
  timeZone = APPOINTMENT_TIME_ZONE,
): boolean {
  if (!dateKey) return false;

  const todayKey = getTodayDateKey(timeZone);
  if (dateKey > todayKey) return false;
  if (dateKey < todayKey) return true;

  const slotMinutes = parseTimeSlotToMinutes(slot);
  if (slotMinutes === null) return false;

  const now = getZonedParts(new Date(), timeZone);
  const nowMinutes = now.hour * 60 + now.minute;
  return slotMinutes <= nowMinutes;
}
