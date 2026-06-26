# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

A Home Assistant Lovelace custom card for Aqara pet feeders (`ZNCWWSQ01LM`) set
up via Zigbee2MQTT. It is a Lit-based custom element bundled to a single JS file
that users add as a dashboard resource — not a standalone web app. See
`README.md` for user-facing features and config.

## Commands

```bash
npm install
npm run build       # rollup -> dist/aqara-pet-feeder-card.js (minified)
npm run watch       # rebuild + sourcemaps on change
npm run typecheck   # tsc --noEmit
npm run lint        # eslint + typecheck
```

There are no unit tests; verification is manual against a running Home Assistant
(load the built `dist/` file as a resource). The build's only warnings come from
a third-party dep (`@formatjs` `this` rewrite) and are harmless.

`dist/` is committed on purpose — HACS/manual installs consume the built file.
Rebuild and commit `dist/` whenever `src/` changes.

## Architecture

Entry point `src/aqara-pet-feeder-card.ts` registers two custom elements and
pushes the card into `window.customCards` for the dashboard picker:
- `aqara-pet-feeder-card` — the card.
- `aqara-pet-feeder-card-editor` (`src/editor.ts`) — the visual config editor,
  returned from the card's static `getConfigElement`.

Data flow follows HA card conventions: HA calls `setConfig(config)` once and
reassigns `set hass(hass)` on every state change. Keep `set hass` cheap — it
re-resolves entities and re-syncs the schedule, nothing heavy.

**One card instance = one feeder.** Config targets a feeder `device`; the card
does not hardcode entity ids.

### Entity resolution (`src/entity-resolver.ts`)

The feeder exposes ~12 Z2M properties, each surfaced as a separate HA entity.
The card works in terms of logical **feeder functions** (`FeederFunction` in
`src/types.ts`), not raw entity ids. `resolveEntities()` maps a `device` id to a
`FeederEntityMap` by reading the entity registry (`hass.entities`), filtering to
the device, and matching each function by entity-id suffix + allowed domain.
Explicit `entities:` overrides in config always win. When adding a new feeder
function, update `FeederEntityMap`, `FUNCTION_SUFFIXES`, and `FUNCTION_DOMAINS`
together.

### Schedule is special (`src/schedule.ts`)

HA has no usable editor for the feeder's list-type `schedule`, so schedules are
**pushed over raw MQTT**, not via an entity: the card calls `mqtt.publish` to
`<z2m_topic>/<z2m_name>/set` with `{"schedule":[...]}`. This is why config needs
`z2m_name`; without it the schedule save is disabled. `schedule.ts` owns the
day-token/preset conversions, payload building, and lenient readback parsing
(Z2M may return JSON, an array, or tuple strings across versions).

### Service calls

All device control goes through `this._hass.callService(...)` — never talk to
the Aqara cloud or MQTT broker directly except via the `mqtt.publish` service.
Manual feed branches on the `feed` entity's domain (button vs. select).

## Verified against real hardware (Rosie Feeder)

Entity naming, the schedule format, and resolution have been confirmed on a real
ZNCWWSQ01LM via Z2M:

- Entities are `<select|sensor|number|switch|binary_sensor>.<slug>_<property>`,
  e.g. `select.rosie_feeder_feed`, `sensor.rosie_feeder_schedule`. The
  suffix+domain matching in `entity-resolver.ts` resolves all of them. There is
  also a slug fallback (scan `hass.states` by `z2m_name` slug) for when the
  entity registry (`hass.entities`) isn't populated.
- The `schedule` **readback** sensor renders the list as a **Python repr with
  single quotes**, e.g. `[{'days': 'everyday', 'hour': 5, 'minute': 0, 'size':
  2}]` — not valid JSON. `parseSchedule` in `schedule.ts` handles this by
  normalizing single→double quotes (and True/False/None) before `JSON.parse`.
- Fields are `days` / `hour` / `minute` / `size`. The set payload pushed over
  MQTT uses the same shape.

The `entities:` config override remains the escape hatch if a future Z2M version
changes naming.

## Schedule enable/disable (schedule helper)

Rows can be kept but deactivated. The feeder only stores active feedings, so the
full master schedule (incl. disabled rows + `enabled` flags) is persisted to an
optional `input_text` helper (`schedule_helper` config, max length 255).
`encodeMaster`/`decodeMaster` in `schedule.ts` use a compact
`days,hour,minute,size,enabled` (`;`-separated) encoding to fit the 255-char
limit. On save the card writes the helper and pushes only enabled rows to the
device. When a helper is configured and populated it is the schedule's source of
truth (`_syncSchedule`); otherwise the device readback is, and disabled rows are
session-only.
