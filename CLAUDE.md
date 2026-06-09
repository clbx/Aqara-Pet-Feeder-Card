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

## Important caveat

The Z2M entity names, option values, and exact `schedule` payload were taken
from the Z2M device docs second-hand and have **not** been verified against real
hardware. `entity-resolver.ts` (suffix matching) and `schedule.ts` (payload
shape) are the most likely things to need adjustment once tested on a real
feeder. The `entities:` config override is the user's escape hatch.
