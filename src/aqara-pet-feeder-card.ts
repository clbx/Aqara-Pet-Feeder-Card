import { LitElement, html, nothing, TemplateResult } from "lit";
import { customElement, state } from "lit/decorators.js";
import { HomeAssistant, LovelaceCard } from "custom-card-helpers";
import { HassEntity } from "home-assistant-js-websocket";

import {
  AqaraPetFeederCardConfig,
  FeederEntityMap,
  FeederFunction,
  ScheduleEntry,
} from "./types";
import { resolveEntities } from "./entity-resolver";
import {
  buildSchedulePayload,
  decodeMaster,
  encodeMaster,
  parseSchedule,
  scheduleTopic,
} from "./schedule";
import { cardStyles } from "./styles";
import "./editor";

const CARD_VERSION = "0.1.0";

/* eslint-disable no-console */
console.info(
  `%c AQARA-PET-FEEDER-CARD %c v${CARD_VERSION} `,
  "color: white; background: #3f7e9c; font-weight: 700;",
  "color: #3f7e9c; background: white; font-weight: 700;"
);
/* eslint-enable no-console */

@customElement("aqara-pet-feeder-card")
export class AqaraPetFeederCard extends LitElement implements LovelaceCard {
  @state() private _config?: AqaraPetFeederCardConfig;
  @state() private _hass?: HomeAssistant;
  @state() private _entities: FeederEntityMap = {};

  /** Working copy of the schedule being edited. */
  @state() private _schedule: ScheduleEntry[] = [];
  /** True once the user edits the schedule, so we stop syncing from device. */
  @state() private _scheduleDirty = false;
  /** Last raw schedule value we synced from, to detect device-side changes. */
  private _lastSyncedSchedule = "";

  /** Chosen portions for the next manual feed; undefined = follow the device. */
  @state() private _feedPortions?: number;

  /** Transient feedback state for the "Save to feeder" button. */
  @state() private _saveState: "idle" | "saving" | "saved" | "error" = "idle";
  private _saveTimer?: ReturnType<typeof setTimeout>;

  static override styles = cardStyles;

  static getConfigElement(): HTMLElement {
    return document.createElement("aqara-pet-feeder-card-editor");
  }

  static getStubConfig(): Partial<AqaraPetFeederCardConfig> {
    return { z2m_topic: "zigbee2mqtt" };
  }

  setConfig(config: AqaraPetFeederCardConfig): void {
    if (!config) throw new Error("Invalid configuration");
    this._config = config;
    if (this._hass) this._refreshEntities();
  }

  set hass(hass: HomeAssistant) {
    this._hass = hass;
    this._refreshEntities();
    this._syncSchedule();
  }

  get hass(): HomeAssistant | undefined {
    return this._hass;
  }

  getCardSize(): number {
    return 8;
  }

  private _refreshEntities(): void {
    if (!this._hass || !this._config) return;
    this._entities = resolveEntities(this._hass, this._config);
  }

  /** Current value of the configured schedule helper, if it holds content. */
  private _helperValue(): string | undefined {
    const id = this._config?.schedule_helper;
    if (!id || !this._hass) return undefined;
    const state = this._hass.states[id]?.state;
    if (!state || state === "unknown" || state === "unavailable") {
      return undefined;
    }
    return state;
  }

  /**
   * Sync the editor's working schedule from its source of truth, unless the
   * user is mid-edit. The schedule helper (if configured and populated) wins —
   * it carries disabled entries the device can't store. Otherwise fall back to
   * the device's current schedule (all entries active).
   */
  private _syncSchedule(): void {
    if (this._scheduleDirty) return;

    const helperValue = this._helperValue();
    const fromHelper = helperValue !== undefined;
    const raw = fromHelper ? helperValue : this._entity("schedule")?.state ?? "";

    const key = `${fromHelper ? "helper" : "device"}:${raw}`;
    if (key === this._lastSyncedSchedule) return;
    this._lastSyncedSchedule = key;
    this._schedule = fromHelper ? decodeMaster(raw) : parseSchedule(raw);

    if (this._config?.debug) {
      // eslint-disable-next-line no-console
      console.debug(
        "[aqara-pet-feeder-card] schedule synced from",
        fromHelper ? "helper" : "device",
        "raw:",
        raw,
        "parsed:",
        this._schedule
      );
    }
  }

  private _entity(fn: FeederFunction): HassEntity | undefined {
    const id = this._entities[fn];
    return id && this._hass ? this._hass.states[id] : undefined;
  }

  private _domainOf(fn: FeederFunction): string | undefined {
    const id = this._entities[fn];
    return id ? id.split(".", 1)[0] : undefined;
  }

  // ---------------------------------------------------------------- actions

  /** Bounds of the serving_size entity, with feeder defaults. */
  private _servingBounds(): { min: number; max: number } {
    const entity = this._entity("serving_size");
    const min = Number(entity?.attributes.min ?? 1);
    const max = Number(entity?.attributes.max ?? 10);
    return { min, max };
  }

  /** Portions for the next manual feed: user choice, else the device's value. */
  private _feedCount(): number {
    const { min, max } = this._servingBounds();
    const fromDevice = Number(this._entity("serving_size")?.state);
    const base = this._feedPortions ?? (Number.isNaN(fromDevice) ? min : fromDevice);
    return Math.min(max, Math.max(min, Math.round(base)));
  }

  private _adjustFeedCount(delta: number): void {
    const { min, max } = this._servingBounds();
    this._feedPortions = Math.min(max, Math.max(min, this._feedCount() + delta));
  }

  private async _feed(): Promise<void> {
    if (!this._hass) return;
    const id = this._entities.feed;
    if (!id) return;

    // Match the dispensed amount to the chosen portion count before feeding.
    const serving = this._entity("serving_size");
    if (serving) {
      const count = this._feedCount();
      if (count !== Number(serving.state)) {
        await this._setNumber("serving_size", count);
      }
    }

    const domain = this._domainOf("feed");
    if (domain === "button") {
      this._hass.callService("button", "press", { entity_id: id });
    } else if (domain === "select") {
      this._hass.callService("select", "select_option", {
        entity_id: id,
        option: "START",
      });
    } else {
      // Best-effort fallback.
      this._hass.callService("homeassistant", "turn_on", { entity_id: id });
    }
  }

  private _selectOption(fn: FeederFunction, option: string): void {
    const id = this._entities[fn];
    if (!id || !this._hass) return;
    this._hass.callService("select", "select_option", {
      entity_id: id,
      option,
    });
  }

  private _setNumber(fn: FeederFunction, value: number): Promise<unknown> {
    const id = this._entities[fn];
    if (!id || !this._hass) return Promise.resolve();
    return this._hass.callService("number", "set_value", {
      entity_id: id,
      value,
    });
  }

  private _toggle(fn: FeederFunction): void {
    const id = this._entities[fn];
    if (!id || !this._hass) return;
    const domain = this._domainOf(fn) ?? "homeassistant";
    this._hass.callService(domain, "toggle", { entity_id: id });
  }

  private async _saveSchedule(): Promise<void> {
    if (!this._hass || !this._config || this._saveState === "saving") return;
    const name = this._config.z2m_name;
    if (!name) return;

    clearTimeout(this._saveTimer);
    this._saveState = "saving";
    try {
      // Persist the full master schedule (incl. disabled entries) to the helper.
      if (this._config.schedule_helper) {
        await this._hass.callService("input_text", "set_value", {
          entity_id: this._config.schedule_helper,
          value: encodeMaster(this._schedule),
        });
      }

      // Push only the enabled entries to the feeder.
      const topic = scheduleTopic(this._config.z2m_topic ?? "zigbee2mqtt", name);
      const payload = buildSchedulePayload(
        this._schedule.filter((e) => e.enabled)
      );
      await this._hass.callService("mqtt", "publish", { topic, payload });

      this._scheduleDirty = false;
      this._saveState = "saved";
    } catch (err) {
      this._saveState = "error";
      // eslint-disable-next-line no-console
      console.error("[aqara-pet-feeder-card] schedule save failed:", err);
    }
    this._saveTimer = setTimeout(() => {
      this._saveState = "idle";
    }, 2500);
  }

  // ----------------------------------------------------- schedule editing

  private _addScheduleRow(): void {
    this._schedule = [
      ...this._schedule,
      { days: "everyday", hour: 8, minute: 0, size: 1, enabled: true },
    ];
    this._scheduleDirty = true;
  }

  private _toggleEnabled(index: number): void {
    this._updateRow(index, { enabled: !this._schedule[index].enabled });
  }

  private _removeScheduleRow(index: number): void {
    this._schedule = this._schedule.filter((_, i) => i !== index);
    this._scheduleDirty = true;
  }

  private _updateRow(index: number, patch: Partial<ScheduleEntry>): void {
    this._schedule = this._schedule.map((e, i) =>
      i === index ? { ...e, ...patch } : e
    );
    this._scheduleDirty = true;
  }

  // --------------------------------------------------------------- render

  override render(): TemplateResult | typeof nothing {
    if (!this._config || !this._hass) return nothing;
    if (!this._config.device && !this._config.entities) {
      return html`<ha-card
        ><div class="warning">
          No feeder configured. Edit the card and select your feeder device.
        </div></ha-card
      >`;
    }

    return html`
      <ha-card>
        ${this._renderHeader()} ${this._renderFeed()} ${this._renderStats()}
        ${this._renderSchedule()} ${this._renderSettings()}
      </ha-card>
    `;
  }

  private _renderHeader(): TemplateResult {
    const errorOn = this._entity("error")?.state === "on";
    const name =
      this._config?.name ||
      this._entity("feeding_source")?.attributes.friendly_name ||
      "Pet Feeder";
    return html`
      <div class="header">
        ${this._config?.pet_image
          ? html`<img
              class="pet-image"
              src="${this._config.pet_image}"
              alt="Pet"
            />`
          : nothing}
        <div class="title">${name}</div>
        ${errorOn
          ? html`<span class="error-badge"
              ><ha-icon icon="mdi:alert-circle"></ha-icon>Error</span
            >`
          : nothing}
      </div>
    `;
  }

  private _renderFeed(): TemplateResult | typeof nothing {
    if (!this._entities.feed) return nothing;
    const hasServing = Boolean(this._entity("serving_size"));
    const { min, max } = this._servingBounds();
    const count = this._feedCount();
    return html`
      <div class="section">
        <div class="feed-row">
          ${hasServing
            ? html`<div
                class="stepper"
                role="group"
                aria-label="Portions per feed"
              >
                <button
                  class="stepper-button"
                  ?disabled=${count <= min}
                  @click=${() => this._adjustFeedCount(-1)}
                  aria-label="Fewer portions"
                >
                  <ha-icon icon="mdi:minus"></ha-icon>
                </button>
                <div class="stepper-value">
                  ${count}<span class="stepper-unit">×</span>
                </div>
                <button
                  class="stepper-button"
                  ?disabled=${count >= max}
                  @click=${() => this._adjustFeedCount(1)}
                  aria-label="More portions"
                >
                  <ha-icon icon="mdi:plus"></ha-icon>
                </button>
              </div>`
            : nothing}
          <button class="feed-button" @click=${this._feed}>
            <ha-icon icon="mdi:food-drumstick"></ha-icon>Feed now
          </button>
        </div>
      </div>
    `;
  }

  /** Timestamp of the most recent feed, from the feeding sensors' last_changed. */
  private _lastFedTime(): string | undefined {
    const stamps = [this._entity("feeding_size"), this._entity("feeding_source")]
      .map((e) => e?.last_changed)
      .filter((t): t is string => Boolean(t));
    if (!stamps.length) return undefined;
    // ISO 8601 (UTC) strings sort chronologically; take the most recent.
    return stamps.sort().pop();
  }

  private _renderStats(): TemplateResult | typeof nothing {
    const portions = this._entity("portions_per_day");
    const grams = this._entity("weight_per_day");
    const lastSource = this._entity("feeding_source");
    const lastFed = this._lastFedTime();
    if (!portions && !grams && !lastFed) return nothing;

    return html`
      <div class="section">
        <div class="stat stat-row">
          ${lastFed
            ? html`<div class="last-fed">
                <div class="value">
                  <ha-relative-time
                    .hass=${this._hass}
                    .datetime=${lastFed}
                  ></ha-relative-time>
                </div>
                <div class="label">
                  last fed${lastSource ? ` · ${lastSource.state}` : ""}
                </div>
              </div>`
            : nothing}
          ${portions || grams
            ? html`<div class="today-summary">
                ${portions
                  ? html`<span><b>${portions.state}</b> portions</span>`
                  : nothing}
                ${grams
                  ? html`<span><b>${grams.state}</b>${this._unit(grams)}</span>`
                  : nothing}
              </div>`
            : nothing}
        </div>
      </div>
    `;
  }

  private _unit(entity: HassEntity): string {
    return entity.attributes.unit_of_measurement
      ? ` ${entity.attributes.unit_of_measurement}`
      : "";
  }

  private _renderSchedule(): TemplateResult | typeof nothing {
    const canSave = Boolean(this._config?.z2m_name);
    return html`
      <div class="section">
        <div class="section-title">Schedule</div>
        ${this._schedule.map((entry, i) => this._renderScheduleRow(entry, i))}
        ${this._schedule.length === 0
          ? html`<div class="label">No scheduled feedings.</div>`
          : nothing}
        <div class="row-actions">
          <button class="secondary-button" @click=${this._addScheduleRow}>
            <ha-icon icon="mdi:plus"></ha-icon> Add
          </button>
          <button
            class="secondary-button save-button save-${this._saveState}"
            ?disabled=${!canSave || this._saveState === "saving"}
            @click=${this._saveSchedule}
            title=${canSave
              ? "Push schedule to feeder"
              : "Set the Z2M friendly name in the card config to enable saving"}
          >
            <ha-icon icon=${this._saveButtonIcon()}></ha-icon>
            ${this._saveButtonLabel()}
          </button>
        </div>
        ${!canSave
          ? html`<div class="warning">
              Set the Zigbee2MQTT friendly name in the card config to push
              schedules to the device.
            </div>`
          : nothing}
      </div>
    `;
  }

  private _saveButtonIcon(): string {
    switch (this._saveState) {
      case "saving":
        return "mdi:loading";
      case "saved":
        return "mdi:check";
      case "error":
        return "mdi:alert-circle";
      default:
        return "mdi:content-save";
    }
  }

  private _saveButtonLabel(): string {
    switch (this._saveState) {
      case "saving":
        return "Saving…";
      case "saved":
        return "Saved!";
      case "error":
        return "Failed";
      default:
        return "Save to feeder";
    }
  }

  private _renderScheduleRow(
    entry: ScheduleEntry,
    index: number
  ): TemplateResult {
    return html`
      <div class="schedule-row ${entry.enabled ? "" : "row-disabled"}">
        <button
          class="icon-button toggle-enabled ${entry.enabled ? "on" : ""}"
          @click=${() => this._toggleEnabled(index)}
          title=${entry.enabled
            ? "Enabled — click to disable (kept but not fed)"
            : "Disabled — click to enable"}
          aria-pressed=${entry.enabled}
        >
          <ha-icon
            icon=${entry.enabled
              ? "mdi:check-circle"
              : "mdi:circle-outline"}
          ></ha-icon>
        </button>
        <input
          type="time"
          .value=${`${String(entry.hour).padStart(2, "0")}:${String(
            entry.minute
          ).padStart(2, "0")}`}
          @change=${(e: Event) => {
            const [h, m] = (e.target as HTMLInputElement).value.split(":");
            this._updateRow(index, { hour: Number(h), minute: Number(m) });
          }}
        />
        <input
          type="number"
          min="1"
          max="10"
          .value=${String(entry.size)}
          @change=${(e: Event) =>
            this._updateRow(index, {
              size: Number((e.target as HTMLInputElement).value),
            })}
          title="Portions"
        />
        <button
          class="icon-button"
          @click=${() => this._removeScheduleRow(index)}
          title="Remove"
        >
          <ha-icon icon="mdi:delete"></ha-icon>
        </button>
      </div>
    `;
  }

  private _renderSettings(): TemplateResult | typeof nothing {
    const mode = this._entity("mode");
    const serving = this._entity("serving_size");
    const portionWeight = this._entity("portion_weight");
    const childLock = this._entity("child_lock");
    const led = this._entity("led_indicator");
    if (!mode && !serving && !portionWeight && !childLock && !led) {
      return nothing;
    }

    return html`
      <div class="section">
        <details>
          <summary>Settings</summary>
          <div class="settings-grid">
            ${mode ? this._renderModeSetting(mode) : nothing}
            ${serving
              ? this._renderNumberSetting("serving_size", serving, "Serving size")
              : nothing}
            ${portionWeight
              ? this._renderNumberSetting(
                  "portion_weight",
                  portionWeight,
                  "Portion weight (g)"
                )
              : nothing}
            ${childLock
              ? this._renderToggleSetting("child_lock", childLock, "Child lock")
              : nothing}
            ${led
              ? this._renderToggleSetting("led_indicator", led, "LED indicator")
              : nothing}
          </div>
        </details>
      </div>
    `;
  }

  private _renderModeSetting(entity: HassEntity): TemplateResult {
    const options: string[] = entity.attributes.options ?? [];
    return html`
      <div class="setting-label">Mode</div>
      <select
        @change=${(e: Event) =>
          this._selectOption("mode", (e.target as HTMLSelectElement).value)}
      >
        ${options.map(
          (opt) =>
            html`<option value=${opt} ?selected=${opt === entity.state}>
              ${opt}
            </option>`
        )}
      </select>
    `;
  }

  private _renderNumberSetting(
    fn: FeederFunction,
    entity: HassEntity,
    label: string
  ): TemplateResult {
    return html`
      <div class="setting-label">${label}</div>
      <input
        type="number"
        min=${entity.attributes.min ?? 1}
        max=${entity.attributes.max ?? 100}
        step=${entity.attributes.step ?? 1}
        .value=${entity.state}
        @change=${(e: Event) =>
          this._setNumber(fn, Number((e.target as HTMLInputElement).value))}
      />
    `;
  }

  private _renderToggleSetting(
    fn: FeederFunction,
    entity: HassEntity,
    label: string
  ): TemplateResult {
    const on = entity.state === "on" || entity.state === "locked";
    return html`
      <div class="setting-label">${label}</div>
      <ha-switch
        .checked=${on}
        @change=${() => this._toggle(fn)}
      ></ha-switch>
    `;
  }
}

// Surface the card in Home Assistant's "add card" picker.
(window as unknown as { customCards?: unknown[] }).customCards =
  (window as unknown as { customCards?: unknown[] }).customCards || [];
(
  window as unknown as {
    customCards: { type: string; name: string; description: string }[];
  }
).customCards.push({
  type: "aqara-pet-feeder-card",
  name: "Aqara Pet Feeder Card",
  description: "Control and monitor Aqara pet feeders set up via Zigbee2MQTT.",
});
