export type TimestampMode = "seconds" | "milliseconds" | "iso" | "local";

export type TimestampResult = {
  seconds: string;
  milliseconds: string;
  iso: string;
  utc: string;
  local: string;
  timezone: string;
};

const MAX_DATE_MS = 8_640_000_000_000_000;

function parseUnixTimestamp(
  input: string,
  mode: "seconds" | "milliseconds",
): Date {
  const pattern =
    mode === "seconds" ? /^([+-]?)(\d+)(?:\.(\d{1,3}))?$/ : /^([+-]?)(\d+)$/;

  const match = input.match(pattern);

  if (!match) {
    throw new Error(
      mode === "seconds"
        ? "Enter valid Unix seconds with up to three decimal places."
        : "Enter a whole number of milliseconds.",
    );
  }

  const [, sign, whole, fraction = ""] = match;

  const magnitude =
    mode === "seconds"
      ? Number(whole) * 1000 + Number(fraction.padEnd(3, "0"))
      : Number(whole);

  const milliseconds = sign === "-" ? -magnitude : magnitude;

  if (
    !Number.isSafeInteger(milliseconds) ||
    Math.abs(milliseconds) > MAX_DATE_MS
  ) {
    throw new Error("Timestamp is outside the supported date range.");
  }

  return new Date(milliseconds);
}

function parseDateTime(input: string, mode: "iso" | "local"): Date {
  const match = input.match(
    /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})(?::(\d{2})(?:\.(\d{1,3}))?)?(Z|[+-]\d{2}:\d{2})?$/,
  );

  if (!match) {
    throw new Error("Enter a valid ISO-style date and time.");
  }

  const [
    ,
    yearText,
    monthText,
    dayText,
    hourText,
    minuteText,
    secondText = "0",
    fraction = "",
    timezone,
  ] = match;

  if (mode === "iso" && !timezone) {
    throw new Error("ISO dates must include Z or a timezone offset.");
  }

  if (mode === "local" && timezone) {
    throw new Error("Local dates must not include a timezone offset.");
  }

  const year = Number(yearText);
  const month = Number(monthText);
  const day = Number(dayText);
  const hour = Number(hourText);
  const minute = Number(minuteText);
  const second = Number(secondText);
  const millisecond = Number(fraction.padEnd(3, "0"));

  if (
    month < 1 ||
    month > 12 ||
    day < 1 ||
    day > 31 ||
    hour > 23 ||
    minute > 59 ||
    second > 59
  ) {
    throw new Error("Invalid date or time.");
  }

  const calendarDate = new Date(0);

  calendarDate.setUTCFullYear(year, month - 1, day);

  calendarDate.setUTCHours(hour, minute, second, millisecond);

  if (
    calendarDate.getUTCFullYear() !== year ||
    calendarDate.getUTCMonth() !== month - 1 ||
    calendarDate.getUTCDate() !== day
  ) {
    throw new Error("Invalid calendar date.");
  }

  if (mode === "local") {
    const localDate = new Date(0);

    localDate.setFullYear(year, month - 1, day);

    localDate.setHours(hour, minute, second, millisecond);

    if (
      localDate.getFullYear() !== year ||
      localDate.getMonth() !== month - 1 ||
      localDate.getDate() !== day ||
      localDate.getHours() !== hour ||
      localDate.getMinutes() !== minute ||
      localDate.getSeconds() !== second ||
      localDate.getMilliseconds() !== millisecond
    ) {
      throw new Error("This local date or time does not exist.");
    }

    return localDate;
  }

  if (timezone === "Z") {
    return calendarDate;
  }

  const offset = timezone!;

  const offsetHours = Number(offset.slice(1, 3));
  const offsetMinutes = Number(offset.slice(4, 6));

  if (offsetHours > 23 || offsetMinutes > 59) {
    throw new Error("Invalid timezone offset.");
  }

  const direction = offset.startsWith("-") ? -1 : 1;

  const offsetMs = direction * (offsetHours * 60 + offsetMinutes) * 60_000;

  return new Date(calendarDate.getTime() - offsetMs);
}

function formatUnixSeconds(milliseconds: number): string {
  const absolute = Math.abs(milliseconds);
  const whole = Math.floor(absolute / 1000);
  const fraction = absolute % 1000;
  const sign = milliseconds < 0 ? "-" : "";

  if (fraction === 0) {
    return `${sign}${whole}`;
  }

  const decimal = String(fraction).padStart(3, "0").replace(/0+$/, "");

  return `${sign}${whole}.${decimal}`;
}

export function convertTimestamp(
  input: string,
  mode: TimestampMode,
): TimestampResult {
  const value = input.trim();

  if (!value) {
    throw new Error("Please enter a timestamp or date.");
  }

  if (value.length > 128) {
    throw new Error("Input exceeds the maximum length.");
  }

  const date =
    mode === "seconds" || mode === "milliseconds"
      ? parseUnixTimestamp(value, mode)
      : parseDateTime(value, mode);

  const milliseconds = date.getTime();

  if (!Number.isFinite(milliseconds)) {
    throw new Error("Invalid date or timestamp.");
  }

  return {
    seconds: formatUnixSeconds(milliseconds),
    milliseconds: String(milliseconds),
    iso: date.toISOString(),
    utc: date.toUTCString(),
    local: date.toString(),
    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone || "Unknown",
  };
}
