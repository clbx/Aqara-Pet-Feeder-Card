import { HomeAssistant } from "custom-card-helpers";
import {
  AqaraPetFeederCardConfig,
  FeederEntityMap,
  FeederFunction,
} from "./types";

/**
 * Substrings (entity_id suffix, after the object-id prefix) that identify each
 * feeder function as exposed by Zigbee2MQTT's MQTT discovery. Order within each
 * array is priority — earlier matches win. These are matched case-insensitively
 * against the object_id portion of the entity_id.
 *
 * NOTE: Z2M/HA naming can vary by version and slugified friendly name. The
 * `entities` config override exists precisely for when auto-resolution misses.
 */
const FUNCTION_SUFFIXES: Record<FeederFunction, string[]> = {
  feed: ["feed"],
  mode: ["mode"],
  serving_size: ["serving_size"],
  portion_weight: ["portion_weight"],
  led_indicator: ["led_indicator", "led"],
  child_lock: ["child_lock"],
  feeding_source: ["feeding_source"],
  feeding_size: ["feeding_size"],
  portions_per_day: ["portions_per_day"],
  weight_per_day: ["weight_per_day"],
  error: ["error"],
  schedule: ["schedule"],
};

/**
 * Domains a function may legitimately live in. Used to disambiguate when a
 * suffix could match multiple entities of the same device (e.g. a `feed`
 * select vs. a diagnostic sensor).
 */
const FUNCTION_DOMAINS: Partial<Record<FeederFunction, string[]>> = {
  feed: ["select", "button"],
  mode: ["select"],
  serving_size: ["number"],
  portion_weight: ["number"],
  led_indicator: ["switch"],
  child_lock: ["switch", "lock"],
  feeding_source: ["sensor"],
  feeding_size: ["sensor"],
  portions_per_day: ["sensor", "number"],
  weight_per_day: ["sensor"],
  error: ["binary_sensor"],
  schedule: ["sensor", "text"],
};

interface EntityRegistryEntry {
  entity_id: string;
  device_id?: string | null;
}

const LOG_PREFIX = "[aqara-pet-feeder-card]";

function objectIdOf(entityId: string): string {
  return entityId.slice(entityId.indexOf(".") + 1).toLowerCase();
}

function domainOf(entityId: string): string {
  return entityId.split(".", 1)[0];
}

/** Turn a Z2M friendly name into the slug HA uses in object_ids. */
export function slugify(name: string): string {
  return name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "");
}

/** All entity_ids registered to the given device via the entity registry. */
function entitiesFromRegistry(
  hass: HomeAssistant,
  deviceId: string
): string[] {
  // hass.entities is the entity registry keyed by entity_id (HA 2023.4+).
  const registry = (hass as unknown as {
    entities?: Record<string, EntityRegistryEntry>;
  }).entities;
  if (!registry) return [];
  return Object.values(registry)
    .filter((e) => e.device_id === deviceId)
    .map((e) => e.entity_id);
}

/**
 * Fallback: find entities by matching the object_id prefix against a slug
 * (derived from the Z2M friendly name). Works without the entity registry by
 * scanning hass.states directly.
 */
function entitiesFromSlug(hass: HomeAssistant, slug: string): string[] {
  if (!slug || !hass.states) return [];
  return Object.keys(hass.states).filter((id) => {
    const obj = objectIdOf(id);
    return obj === slug || obj.startsWith(`${slug}_`);
  });
}

function matchFunction(
  fn: FeederFunction,
  entityIds: string[]
): string | undefined {
  const allowedDomains = FUNCTION_DOMAINS[fn];
  for (const suffix of FUNCTION_SUFFIXES[fn]) {
    const candidates = entityIds.filter((id) => {
      if (!objectIdOf(id).includes(suffix)) return false;
      if (allowedDomains && !allowedDomains.includes(domainOf(id))) return false;
      return true;
    });
    if (candidates.length) {
      // Prefer the shortest object_id — least likely to be a compound/unrelated
      // entity that merely contains the suffix.
      candidates.sort((a, b) => a.length - b.length);
      return candidates[0];
    }
  }
  return undefined;
}

/**
 * Resolve the feeder function -> entity_id map for the configured device, then
 * apply any explicit overrides from the card config. Overrides always win, even
 * over a successful auto-match.
 *
 * Resolution order:
 *   1. entity registry, filtered by `device`
 *   2. fallback: scan hass.states for object_ids prefixed by the `z2m_name` slug
 *
 * Set `debug: true` in the card config to log each step to the console.
 */
export function resolveEntities(
  hass: HomeAssistant,
  config: AqaraPetFeederCardConfig
): FeederEntityMap {
  const debug = Boolean(config.debug);
  const log = (...args: unknown[]): void => {
    // eslint-disable-next-line no-console
    if (debug) console.debug(LOG_PREFIX, ...args);
  };

  const hasRegistry = Boolean(
    (hass as unknown as { entities?: unknown }).entities
  );
  log("hass.entities registry present:", hasRegistry);

  let entityIds: string[] = [];
  let source = "none";

  if (config.device) {
    entityIds = entitiesFromRegistry(hass, config.device);
    source = "registry";
    log(`device "${config.device}" -> ${entityIds.length} registry entities`);
  } else {
    log("no `device` configured");
  }

  if (entityIds.length === 0 && config.z2m_name) {
    const slug = slugify(config.z2m_name);
    entityIds = entitiesFromSlug(hass, slug);
    source = "slug";
    log(
      `falling back to slug "${slug}" (from z2m_name "${config.z2m_name}") -> ${entityIds.length} state entities`
    );
  }

  if (entityIds.length === 0) {
    log(
      "no candidate entities found. Set `z2m_name` (e.g. \"Rosie Feeder\") or use the `entities:` override block."
    );
  } else {
    log(`candidate entities (via ${source}):`, entityIds);
  }

  const map: FeederEntityMap = {};
  (Object.keys(FUNCTION_SUFFIXES) as FeederFunction[]).forEach((fn) => {
    const override = config.entities?.[fn];
    if (override) {
      map[fn] = override;
      log(`${fn}: override -> ${override}`);
      return;
    }
    const matched = matchFunction(fn, entityIds);
    if (matched) {
      map[fn] = matched;
      log(`${fn}: matched -> ${matched}`);
    } else {
      log(`${fn}: NO MATCH`);
    }
  });

  log("resolved entity map:", { ...map });
  return map;
}
