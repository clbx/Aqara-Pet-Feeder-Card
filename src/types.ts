import { LovelaceCardConfig } from "custom-card-helpers";

/**
 * The logical functions of an Aqara feeder, each backed by a Home Assistant
 * entity. Keys here are stable card-internal names; values are resolved to
 * concrete entity_ids either automatically from the device or via the
 * `entities` override block in the card config.
 */
export interface FeederEntityMap {
  /** Manual feed trigger (Z2M `feed`, usually a select/button). */
  feed?: string;
  /** Operating mode select (Z2M `mode`: schedule/manual). */
  mode?: string;
  /** Portions dispensed per manual serving (Z2M `serving_size`, number). */
  serving_size?: string;
  /** Grams per portion (Z2M `portion_weight`, number). */
  portion_weight?: string;
  /** LED indicator switch (Z2M `led_indicator`). */
  led_indicator?: string;
  /** Child lock switch/lock (Z2M `child_lock`). */
  child_lock?: string;
  /** Source of the last feed (Z2M `feeding_source`, sensor). */
  feeding_source?: string;
  /** Size of the last feed (Z2M `feeding_size`, sensor). */
  feeding_size?: string;
  /** Portions dispensed today (Z2M `portions_per_day`, sensor). */
  portions_per_day?: string;
  /** Grams dispensed today (Z2M `weight_per_day`, sensor). */
  weight_per_day?: string;
  /** Device error flag (Z2M `error`, binary_sensor). */
  error?: string;
  /** Schedule readback, if exposed as an entity (Z2M `schedule`). */
  schedule?: string;
}

export type FeederFunction = keyof FeederEntityMap;

export interface AqaraPetFeederCardConfig extends LovelaceCardConfig {
  type: string;
  /** Home Assistant device_id of the feeder; entities resolve from it. */
  device?: string;
  /** Display name override; falls back to the device name. */
  name?: string;
  /** URL or /local/ path to a picture of the pet. */
  pet_image?: string;
  /** Base MQTT topic for Zigbee2MQTT. Defaults to "zigbee2mqtt". */
  z2m_topic?: string;
  /** Zigbee2MQTT friendly name of the feeder, used for schedule publishing. */
  z2m_name?: string;
  /**
   * entity_id of an input_text helper used to persist the full schedule
   * (including disabled entries). Lets entries be kept but deactivated.
   */
  schedule_helper?: string;
  /** Manual entity_id overrides; win over auto-resolution. */
  entities?: Partial<FeederEntityMap>;
  /** Log entity resolution to the browser console for troubleshooting. */
  debug?: boolean;
}

/** A single scheduled feeding entry. */
export interface ScheduleEntry {
  /** "everyday" | "workdays" | "weekend" | day combo like "mon-wed-fri". */
  days: string;
  hour: number;
  minute: number;
  /** Portions to dispense. */
  size: number;
  /** Whether this entry is pushed to the feeder. Disabled entries are kept
   * (in the schedule helper) but not sent to the device. */
  enabled: boolean;
}
