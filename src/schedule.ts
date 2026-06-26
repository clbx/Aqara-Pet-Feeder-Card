import { ScheduleEntry } from "./types";

/** Day tokens the feeder accepts, in display order. */
export const DAY_TOKENS = [
  "mon",
  "tue",
  "wed",
  "thu",
  "fri",
  "sat",
  "sun",
] as const;

export type DayToken = (typeof DAY_TOKENS)[number];

/** Named presets the feeder accepts for the `days` field. */
export const DAY_PRESETS: Record<string, DayToken[]> = {
  everyday: [...DAY_TOKENS],
  workdays: ["mon", "tue", "wed", "thu", "fri"],
  weekend: ["sat", "sun"],
};

/** Expand a `days` string ("everyday" | "mon-wed-fri") into day tokens. */
export function daysToTokens(days: string): DayToken[] {
  const key = days.toLowerCase();
  if (DAY_PRESETS[key]) return DAY_PRESETS[key];
  return key
    .split("-")
    .map((d) => d.trim())
    .filter((d): d is DayToken => (DAY_TOKENS as readonly string[]).includes(d));
}

/**
 * Collapse a set of selected day tokens back into the most compact `days`
 * string the feeder understands, preferring named presets.
 */
export function tokensToDays(tokens: DayToken[]): string {
  const set = new Set(tokens);
  for (const [preset, presetTokens] of Object.entries(DAY_PRESETS)) {
    if (
      presetTokens.length === set.size &&
      presetTokens.every((t) => set.has(t))
    ) {
      return preset;
    }
  }
  // Keep canonical week order.
  return DAY_TOKENS.filter((t) => set.has(t)).join("-");
}

/** Zero-padded HH:MM for display. */
export function formatTime(hour: number, minute: number): string {
  const h = String(hour).padStart(2, "0");
  const m = String(minute).padStart(2, "0");
  return `${h}:${m}`;
}

/** Build the MQTT set payload for a list of schedule entries. */
export function buildSchedulePayload(entries: ScheduleEntry[]): string {
  return JSON.stringify({
    schedule: entries.map((e) => ({
      days: e.days,
      hour: clampInt(e.hour, 0, 23),
      minute: clampInt(e.minute, 0, 59),
      size: clampInt(e.size, 1, 10),
    })),
  });
}

/** The MQTT topic schedules are published to. */
export function scheduleTopic(z2mTopic: string, z2mName: string): string {
  const base = (z2mTopic || "zigbee2mqtt").replace(/\/$/, "");
  return `${base}/${z2mName}/set`;
}

/**
 * Parse a schedule readback into entries. Z2M may surface the schedule as a
 * JSON string, an already-parsed array, or a comma/`||`-separated string of
 * "days,hour,minute,size" tuples depending on version. Be lenient.
 */
export function parseSchedule(raw: unknown): ScheduleEntry[] {
  if (!raw) return [];

  let value: unknown = raw;
  if (typeof value === "string") {
    const trimmed = value.trim();
    if (trimmed === "" || trimmed.toLowerCase() === "none") return [];
    if (trimmed.startsWith("[") || trimmed.startsWith("{")) {
      value = parseJsonish(trimmed);
      if (value === undefined) return parseTupleString(trimmed);
    } else {
      return parseTupleString(trimmed);
    }
  }

  const arr = Array.isArray(value) ? value : value ? [value] : [];
  return arr.map(normalizeEntry).filter((e): e is ScheduleEntry => e !== null);
}

/**
 * Parse a JSON-ish string. Z2M's HA sensor often renders the schedule as a
 * Python repr (single-quoted keys/values, e.g. `[{'days': 'everyday', ...}]`),
 * which is not valid JSON. Try strict JSON first, then a single-quote ->
 * double-quote normalization.
 */
function parseJsonish(s: string): unknown {
  try {
    return JSON.parse(s);
  } catch {
    /* fall through */
  }
  try {
    const normalized = s
      .replace(/'/g, '"')
      .replace(/\bTrue\b/g, "true")
      .replace(/\bFalse\b/g, "false")
      .replace(/\bNone\b/g, "null");
    return JSON.parse(normalized);
  } catch {
    return undefined;
  }
}

function parseTupleString(s: string): ScheduleEntry[] {
  if (!s) return [];
  // Entries separated by "||", fields by ",".
  return s
    .split("||")
    .map((chunk) => {
      const parts = chunk.split(",").map((p) => p.trim());
      if (parts.length < 4) return null;
      const [days, hour, minute, size] = parts;
      return normalizeEntry({
        days,
        hour: Number(hour),
        minute: Number(minute),
        size: Number(size),
      });
    })
    .filter((e): e is ScheduleEntry => e !== null);
}

function normalizeEntry(obj: unknown): ScheduleEntry | null {
  if (!obj || typeof obj !== "object") return null;
  const o = obj as Record<string, unknown>;
  const days = typeof o.days === "string" ? o.days : "everyday";
  const hour = Number(o.hour);
  const minute = Number(o.minute);
  const size = Number(o.size);
  if (Number.isNaN(hour) || Number.isNaN(minute) || Number.isNaN(size)) {
    return null;
  }
  return {
    days,
    hour: clampInt(hour, 0, 23),
    minute: clampInt(minute, 0, 59),
    size: clampInt(size, 1, 10),
    // Device readbacks have no enabled flag — treat them as active.
    enabled: o.enabled === undefined ? true : Boolean(o.enabled),
  };
}

function clampInt(n: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, Math.round(n)));
}

/**
 * Compactly encode the full schedule (including disabled entries and their
 * enabled flags) for storage in an input_text helper. One entry per `;`,
 * fields joined by `,`: `days,hour,minute,size,enabled`. Compact so it fits
 * the helper's 255-char limit. `days` never contains `,` or `;`.
 */
export function encodeMaster(entries: ScheduleEntry[]): string {
  return entries
    .map(
      (e) =>
        `${e.days},${clampInt(e.hour, 0, 23)},${clampInt(
          e.minute,
          0,
          59
        )},${clampInt(e.size, 1, 10)},${e.enabled ? 1 : 0}`
    )
    .join(";");
}

/** Decode the master schedule string produced by encodeMaster. */
export function decodeMaster(raw: string): ScheduleEntry[] {
  if (!raw || !raw.trim()) return [];
  return raw
    .split(";")
    .map((chunk) => {
      const parts = chunk.split(",");
      if (parts.length < 5) return null;
      const [days, hour, minute, size, enabled] = parts;
      return normalizeEntry({
        days,
        hour: Number(hour),
        minute: Number(minute),
        size: Number(size),
        enabled: enabled.trim() === "1",
      });
    })
    .filter((e): e is ScheduleEntry => e !== null);
}
