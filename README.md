# Aqara-Pet-Feeder-Card

Home Assistant Lovelace card for Aqara pet feeders (`ZNCWWSQ01LM`).

<img width="465" height="566" alt="image" src="https://github.com/user-attachments/assets/c6cd0e23-3b1e-4582-85a2-2d8bb850bc6c" />


**Note: This has only been tested with Zigbee2MQTT. Feeders set up with ZHA may not work with this card.**

## Why

The Aqara pet feeders have relatively poor control in Home Assistant: there's no
way to change the schedule, control is unclear (a selector with two cryptic
options), and setup is awkward. This card makes the feeder easier to work with —
no piles of automations required.

[Zigbee2MQTT documents what the feeder exposes](https://www.zigbee2mqtt.io/devices/ZNCWWSQ01LM.html).

## Features

1. **Schedule editor** — build and push a feeding schedule directly to the
   feeder. Because the schedule lives on the device, it keeps working even if
   Home Assistant is down.
2. **Manual feed** button.
3. **Tracking** — last feeding, plus total served today in portions and grams.
4. **Errors** surfaced on the card.
5. **Pet picture** — a spot to show a photo of your pet.

## Installation

### Manual

1. Download `dist/aqara-pet-feeder-card.js` from this repo.
2. Copy it to `<config>/www/` in your Home Assistant install.
3. Add it as a dashboard resource (Settings → Dashboards → ⋮ → Resources):
   - URL: `/local/aqara-pet-feeder-card.js`
   - Type: JavaScript Module
4. Add the **Aqara Pet Feeder Card** from the card picker.

### HACS (custom repository)

Add this repository to HACS as a custom repository of type *Dashboard*, install,
then add the card from the picker.

## Configuration

Use the visual editor (recommended): pick your feeder device and, to enable
schedule saving, enter the feeder's Zigbee2MQTT friendly name. The card detects
the feeder's entities automatically from the device.

### Options

| Option      | Required | Default        | Description |
|-------------|----------|----------------|-------------|
| `device`    | yes\*    | —              | HA device id of the feeder; entities are resolved from it. |
| `name`      | no       | device name    | Display name override. |
| `pet_image` | no       | —              | URL or `/local/` path to a picture of your pet. |
| `z2m_name`  | for schedules | —         | Zigbee2MQTT friendly name; required to push schedules. |
| `z2m_topic` | no       | `zigbee2mqtt`  | Zigbee2MQTT base MQTT topic. |
| `schedule_helper` | no | —          | `input_text` helper entity used to keep disabled schedule entries; see below. |
| `entities`  | no       | auto-resolved  | Manual entity overrides; see below. |

\* Either `device` (recommended) or an `entities` block must be provided.

### YAML example

```yaml
type: custom:aqara-pet-feeder-card
device: a1b2c3d4e5f6...
name: "Buddy's Feeder"
pet_image: /local/buddy.jpg
z2m_name: buddy_feeder
z2m_topic: zigbee2mqtt
```

### Entity overrides

If the card can't auto-detect an entity (naming varies by Z2M version), override
it explicitly. Keys map to feeder functions:

```yaml
entities:
  feed: select.buddy_feeder_feed
  mode: select.buddy_feeder_mode
  serving_size: number.buddy_feeder_serving_size
  portion_weight: number.buddy_feeder_portion_weight
  led_indicator: switch.buddy_feeder_led_indicator
  child_lock: switch.buddy_feeder_child_lock
  feeding_source: sensor.buddy_feeder_feeding_source
  feeding_size: sensor.buddy_feeder_feeding_size
  portions_per_day: sensor.buddy_feeder_portions_per_day
  weight_per_day: sensor.buddy_feeder_weight_per_day
  error: binary_sensor.buddy_feeder_error
  schedule: sensor.buddy_feeder_schedule
```

### How schedules are pushed

Home Assistant has no usable editor for the feeder's list-type `schedule`
property, so the card publishes the schedule over MQTT to
`<z2m_topic>/<z2m_name>/set` as `{"schedule": [...]}`. This requires the MQTT
integration and the correct `z2m_name`.

### Enabling/disabling feedings (schedule helper)

Each schedule row has an enable toggle so you can keep a feeding but stop it
firing, without deleting it. The feeder itself only stores active feedings, so
the disabled ones are kept in an `input_text` helper instead.

To use it:

1. Create a helper: Settings → Devices & Services → Helpers → Create Helper →
   **Text**. Set **Maximum length to 255**.
2. Put its entity_id in the card's `schedule_helper` option (or pick it in the
   visual editor).

On **Save to feeder**, the full schedule (including disabled rows) is written to
the helper, and only the enabled rows are pushed to the device. Without a
helper, the toggle still works in-session but disabled rows are forgotten on
reload.

## Multiple feeders

Add one card per feeder; each instance targets its own device.

## Development

```bash
npm install
npm run build       # bundle to dist/aqara-pet-feeder-card.js
npm run watch       # rebuild on change
npm run typecheck   # tsc --noEmit
npm run lint        # eslint + typecheck
```
