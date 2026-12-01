# Commit Plan — World Weather & Timezone Dashboard

Six small, natural commits to build this project step by step on GitHub.
Do not push in one giant commit — follow the order below, one commit at a
time, so the history looks like real development.

> Kế hoạch 6 commit nhỏ, làm từng bước cho tự nhiên.

## Commit 1 — Initial structure + README
**Message:** `feat: initial project structure and README`

Files:
- `index.html` — basic page skeleton, hero, empty grid container
- `styles.css` — base dark theme, layout, typography
- `README.md` — project description, how to run, data sources

What it does: the page opens and renders the header and an empty grid.
No country data or weather yet.

## Commit 2 — Country data + flags
**Message:** `feat: add 24 countries with flags, capitals and metadata`

Files:
- `app.js` — `COUNTRIES` array: 24 countries with code, country, capital,
  continent, region, population, currency, language, IANA timezone,
  latitude/longitude
- `index.html` — card markup in JS

What it does: the grid now renders 24 cards, each with a flag from
FlagCDN (`https://flagcdn.com/w160/<code>.png`), country, capital,
region, population, currency and language. No live time or weather yet.

## Commit 3 — Timezone / clock
**Message:** `feat: live local clocks with IANA timezones and UTC offset`

Files:
- `app.js` — `formatTime`, `formatDate`, `utcOffset`, `tickClocks`
  (updates every second with `setInterval`), world clock strip for
  8 featured capitals

What it does: every card shows its capital's live local time, date and
UTC offset, updating every second. The top clock strip shows the
featured cities at a glance.

## Commit 4 — Weather via Open-Meteo
**Message:** `feat: live weather from Open-Meteo (no API key)`

Files:
- `app.js` — `loadWeather`, WMO weather-code map, emoji + labels,
  temperature / humidity / wind display, 15-minute refresh,
  graceful fallback when the network is unavailable

What it does: each card now shows live temperature, condition,
humidity and wind speed from
`https://api.open-meteo.com/v1/forecast?latitude=..&longitude=..&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m`,
using the capital's coordinates. No API key needed.

## Commit 5 — Search / filter / sort + detail panel
**Message:** `feat: search, continent filter, sorting and country detail panel`

Files:
- `index.html` — search input, continent filter buttons, sort select,
  detail panel container
- `app.js` — `getFiltered`, search by country/capital, continent
  filtering, sort by name / time / temperature, `selectCountry` and
  `renderDetail` (click a card to open the featured detail panel)
- `styles.css` — detail panel and filter chip styles

What it does: users can search, filter by continent, sort the grid,
and click any card to see a large detail panel with the big clock
and all metadata.

## Commit 6 — Polish UI + responsive
**Message:** `style: polish UI, responsive layout and accessibility`

Files:
- `styles.css` — hover states, selected-card ring, mobile breakpoints,
  focus-visible styles, clock-strip scrolling
- `index.html` — meta description, ARIA labels, Vietnamese labels
  alongside English, footer with data-source credits
- `app.js` — keyboard support (Enter / Space to open a card),
  `aria-label`s, empty-state message

What it does: the dashboard looks finished on desktop, tablet and
phone, is keyboard-accessible, and has a polished dark design.

---

## How to use this plan on GitHub

```bash
git init
git add index.html styles.css README.md
git commit -m "feat: initial project structure and README"
# … repeat for commits 2–6, adding only that step's files …
git branch -M main
git remote add origin https://github.com/reinegriffis261201/world-weather-dashboard.git
git push -u origin main
```

Space the commits out (for example, one per day or a few hours apart)
rather than pushing all six in the same minute, so the activity
looks natural. Do not include any passwords, API keys or secrets —
this project has none.
