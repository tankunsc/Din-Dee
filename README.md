# Din-Dee web prototype

Open `index.html` in a browser (double-click it, or use the VS Code "Live Server" extension).

## Files

| File | What's in it |
|---|---|
| `index.html` | Page structure: header, plant list, plant guide, and the Add/Edit and Details windows |
| `style.css` | All the styling. Colours are defined at the top in `:root` (light and dark mode) |
| `plants.js` | Plant data: the 5 watering groups and 31 plant types with their moisture ranges |
| `app.js` | Logic: plant cards, watering, auto mode, the add form, the plant guide and saving |
| `lang.js` | All the app's text in English and Thai. Change any wording here |

## How it works now

- Plants are saved in the browser's `localStorage` (key `dindee.v1`), so they only exist on that one browser.
- Moisture readings are **simulated**. Every 2 seconds each plant dries a little (see the `setInterval` near "simulated sensor" in `app.js`). This is the part the ESP32 will replace.
- Auto mode: when moisture drops below a plant's `min`, the app waters it until it reaches `max - 3`.

## Adding a plant type

Add a line to `DB` in `plants.js`:

```js
{id:'sunflower', en:'Sunflower', th:'ทานตะวัน', sci:'Helianthus annuus', g:'moist', min:45, max:70,
 light:'Full sun', icon:'flower', tip:'Your care tip here.'},
```

`icon` must be one of: sprout, leaf, heart, cactus, succulent, flower, herb, fern, grass, tree.

## Later (with the ESP32)

1. Replace the `localStorage` load/save with Firebase Realtime Database.
2. Replace the simulated-sensor loop with a listener on `devices/<id>/latest`.
3. Make the "Water now" button write a command (for example `devices/<id>/command: "water"`) for the ESP32 to read.

## Updating the live site

`index.html` loads the other files as `style.css?v=6`, `app.js?v=6` and so on. When you change any file,
raise that number (for example to `?v=7`) in all four places in `index.html` before you push.
Otherwise phones keep using the old files they already saved, and your change won't show up.
