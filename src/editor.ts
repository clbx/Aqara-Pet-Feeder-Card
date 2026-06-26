import { LitElement, html, nothing, TemplateResult } from "lit";
import { customElement, state } from "lit/decorators.js";
import {
  HomeAssistant,
  LovelaceCardEditor,
  fireEvent,
} from "custom-card-helpers";

import { AqaraPetFeederCardConfig } from "./types";

interface SchemaItem {
  name: string;
  selector: Record<string, unknown>;
}

// HA renders these via ha-form, which lazy-loads the device picker and text
// inputs reliably — unlike instantiating <ha-device-picker> by hand.
const SCHEMA: SchemaItem[] = [
  { name: "device", selector: { device: {} } },
  { name: "name", selector: { text: {} } },
  { name: "pet_image", selector: { text: {} } },
  { name: "z2m_name", selector: { text: {} } },
  { name: "z2m_topic", selector: { text: {} } },
  {
    name: "schedule_helper",
    selector: { entity: { domain: "input_text" } },
  },
];

const LABELS: Record<string, string> = {
  device: "Feeder device",
  name: "Name (optional)",
  pet_image: "Pet image URL or /local/ path (optional)",
  z2m_name: "Zigbee2MQTT friendly name (for schedule saving)",
  z2m_topic: "Zigbee2MQTT base topic",
  schedule_helper: "Schedule helper (optional)",
};

const HELPERS: Record<string, string> = {
  device: "Pick the Aqara feeder. Its entities are detected automatically.",
  z2m_name:
    'Required to push schedules. The device\'s friendly name in Zigbee2MQTT, e.g. "Rosie Feeder".',
  schedule_helper:
    "An input_text helper (set max length to 255) to keep disabled feedings between reloads.",
};

@customElement("aqara-pet-feeder-card-editor")
export class AqaraPetFeederCardEditor
  extends LitElement
  implements LovelaceCardEditor
{
  @state() private _config?: AqaraPetFeederCardConfig;
  @state() private _hass?: HomeAssistant;

  set hass(hass: HomeAssistant) {
    this._hass = hass;
  }

  get hass(): HomeAssistant | undefined {
    return this._hass;
  }

  setConfig(config: AqaraPetFeederCardConfig): void {
    this._config = config;
  }

  private _computeLabel = (schema: SchemaItem): string =>
    LABELS[schema.name] ?? schema.name;

  private _computeHelper = (schema: SchemaItem): string | undefined =>
    HELPERS[schema.name];

  private _valueChanged(ev: CustomEvent): void {
    const config = { ...ev.detail.value } as AqaraPetFeederCardConfig;
    // Drop empty strings so they don't override auto-resolution / defaults.
    (Object.keys(config) as (keyof AqaraPetFeederCardConfig)[]).forEach((k) => {
      if (config[k] === "") delete config[k];
    });
    fireEvent(this, "config-changed", { config });
  }

  override render(): TemplateResult | typeof nothing {
    if (!this._hass || !this._config) return nothing;

    return html`
      <ha-form
        .hass=${this._hass}
        .data=${this._config}
        .schema=${SCHEMA}
        .computeLabel=${this._computeLabel}
        .computeHelper=${this._computeHelper}
        @value-changed=${this._valueChanged}
      ></ha-form>
    `;
  }
}
