// Office hours (demo): Mon–Sat 9:00 AM–7:00 PM, Sun 11:00 AM–5:00 PM, Asia/Karachi.
export interface DayHours {
  day: string;
  label: string;
  open: number; // 24h
  close: number;
}
export const weekHours: DayHours[] = [
  { day: "Monday", label: "9:00 AM – 7:00 PM", open: 9, close: 19 },
  { day: "Tuesday", label: "9:00 AM – 7:00 PM", open: 9, close: 19 },
  { day: "Wednesday", label: "9:00 AM – 7:00 PM", open: 9, close: 19 },
  { day: "Thursday", label: "9:00 AM – 7:00 PM", open: 9, close: 19 },
  { day: "Friday", label: "9:00 AM – 7:00 PM", open: 9, close: 19 },
  { day: "Saturday", label: "9:00 AM – 7:00 PM", open: 9, close: 19 },
  { day: "Sunday", label: "11:00 AM – 5:00 PM", open: 11, close: 17 },
];

const fmtHour = (h: number) =>
  h === 12 ? "12:00 PM" : h > 12 ? `${h - 12}:00 PM` : `${h}:00 AM`;

/** Current weekday (Mon-first index) and fractional hour in Asia/Karachi. */
export function karachiNow(now: Date): { index: number; hour: number } {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Karachi",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).formatToParts(now);
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const index = Math.max(0, days.indexOf(get("weekday")));
  const hour = (Number(get("hour")) % 24) + Number(get("minute")) / 60;
  return { index, hour };
}

export function openStatus(now: Date): { open: boolean; message: string; todayIndex: number } {
  const { index, hour } = karachiNow(now);
  const today = weekHours[index];
  if (hour >= today.open && hour < today.close)
    return { open: true, message: `Open now · closes ${fmtHour(today.close)}`, todayIndex: index };
  if (hour < today.open)
    return { open: false, message: `Closed · opens today at ${fmtHour(today.open)}`, todayIndex: index };
  const tomorrow = weekHours[(index + 1) % 7];
  return {
    open: false,
    message: `Closed · opens ${tomorrow.day} at ${fmtHour(tomorrow.open)}`,
    todayIndex: index,
  };
}
