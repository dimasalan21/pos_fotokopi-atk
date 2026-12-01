/**
 * Date helpers using local calendar dates (YYYY-MM-DD) so relative demo dates
 * always align with the browser's current day.
 */

function pad2(n: number): string {
  return String(n).padStart(2, "0");
}

export function toLocalDateString(date: Date): string {
  return `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())}`;
}

export function toLocalDateTimeString(date: Date): string {
  return `${toLocalDateString(date)}T${pad2(date.getHours())}:${pad2(date.getMinutes())}:${pad2(date.getSeconds())}`;
}

export function getRelativeLocalDateTime(
  baseDate: Date,
  dayOffset: number,
  hour: number,
  minute: number,
): string {
  const d = new Date(
    baseDate.getFullYear(),
    baseDate.getMonth(),
    baseDate.getDate() + dayOffset,
    hour,
    minute,
    0,
  );
  return toLocalDateTimeString(d);
}

export function getRelativeLocalDate(baseDate: Date, dayOffset: number): string {
  const d = new Date(baseDate.getFullYear(), baseDate.getMonth(), baseDate.getDate() + dayOffset);
  return toLocalDateString(d);
}

export function getDateOnly(isoLike: string): string {
  return isoLike.slice(0, 10);
}

export function isSameLocalDay(isoLike: string, referenceDate: Date = new Date()): boolean {
  return getDateOnly(isoLike) === toLocalDateString(referenceDate);
}

export function formatTanggalId(isoLike: string): string {
  const datePart = getDateOnly(isoLike);
  const [y, m, d] = datePart.split("-").map(Number);
  if (!y || !m || !d) return isoLike;
  const dt = new Date(y, m - 1, d);
  return dt.toLocaleDateString("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export function formatWaktuId(isoLike: string): string {
  if (isoLike.length >= 16 && isoLike[10] === "T") {
    return isoLike.slice(11, 16);
  }
  return "";
}

export function formatTanggalWaktuId(isoLike: string): string {
  const tgl = formatTanggalId(isoLike);
  const wkt = formatWaktuId(isoLike);
  return wkt ? `${tgl}, ${wkt}` : tgl;
}
