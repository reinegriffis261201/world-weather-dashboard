# 🌍 World Weather & Timezone Dashboard

A beautiful, responsive, client-side dashboard showing **live local time and weather for 24 countries** around the world — with flags, capitals, continents, population, currency, language, IANA timezone, UTC offset, and current weather.

> Bảng thời tiết & múi giờ thế giới — giờ địa phương và thời tiết trực tiếp cho 24 quốc gia, giao diện tối hiện đại, chạy hoàn toàn phía trình duyệt.

![24 countries](https://img.shields.io/badge/countries-24-blue) ![No API key](https://img.shields.io/badge/API%20key-none-green) ![Static site](https://img.shields.io/badge/build-none-lightgrey)

## ✨ Features

- **24 countries** across Asia, Europe, North America, South America, Africa and Oceania
- **Live clocks** — every local time updates every second, with date and UTC offset
- **Live weather** — temperature, condition, humidity and wind speed from Open-Meteo
- **World clock strip** — a quick horizontal strip for 8 featured capitals
- **Search** by country or capital (e.g. `Japan`, `Hanoi`, `Paris`)
- **Filter by continent** — Asia, Europe, North America, South America, Africa, Oceania
- **Sort** by name, local time, warmest first, or coldest first
- **Detail panel** — click any country card to open a large featured panel with all its details
- **Responsive dark design** — works on desktop, tablet and phone
- **No build step, no API key, no server, no password**

## 🗺️ Countries included

| Continent | Countries |
|---|---|
| Asia (8) | Vietnam, Japan, South Korea, China, India, Thailand, Singapore, Indonesia |
| Europe (6) | United Kingdom, France, Germany, Spain, Italy, Russia |
| North America (3) | United States, Canada, Mexico |
| South America (3) | Brazil, Argentina, Chile |
| Oceania (2) | Australia, New Zealand |
| Africa (2) | Egypt, South Africa |

Each card shows: flag, country, capital, region, population, currency, language, IANA timezone, current local time, UTC offset, temperature, weather condition, humidity and wind speed.

## 🚀 How to run

### Option 1 — Just open the file (easiest)
```bash
# Double-click index.html, or:
open index.html        # macOS
xdg-open index.html    # Linux
start index.html       # Windows
```

### Option 2 — Static server (recommended, avoids any file:// fetch limits)
```bash
# Python
python3 -m http.server 8000
# then open http://localhost:8000

# Node.js
npx serve .
# or
npx http-server .
```

### Option 3 — Deploy anywhere static
Upload the folder to GitHub Pages, Netlify, Vercel, Cloudflare Pages, or any VPS / static host. No build step is needed — `index.html`, `styles.css` and `app.js` are all you need.

## 🧩 How it works

- **Time:** `Intl.DateTimeFormat` with each capital's IANA timezone (e.g. `Asia/Ho_Chi_Minh`, `Europe/London`). The clock ticks every second with `setInterval`.
- **UTC offset:** derived with `Intl.DateTimeFormat(..., { timeZoneName: "shortOffset" })`.
- **Weather:** Open-Meteo, no API key:
  ```
  https://api.open-meteo.com/v1/forecast?latitude=<lat>&longitude=<lon>&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m
  ```
  Latitude/longitude are the capital's coordinates, stored in `app.js`. Weather refreshes every 15 minutes, and there is a “Refresh weather” button. If the network is unavailable, cards still show the clocks.
- **Flags:** FlagCDN, e.g. `https://flagcdn.com/w160/vn.png`
- **Search / filter / sort:** all client-side in `app.js` — no server, no database.

## 📁 Files

```
world-weather-dashboard/
├── index.html      # Structure, hero, clock strip, controls, grid, detail panel
├── styles.css      # Dark modern responsive design
├── app.js          # Country data (24), clocks, weather, search/filter/sort, detail
├── README.md       # This file
└── COMMIT_PLAN.md  # The 6-commit development plan used for this project
```

## 📊 Data sources

- **Flags:** [FlagCDN](https://flagcdn.com/) — `https://flagcdn.com/w160/<code>.png`
- **Weather:** [Open-Meteo](https://open-meteo.com/) — free, no API key. WMO weather codes are mapped to plain-English labels in `app.js`.
- **Timezones:** IANA timezone database, via the browser's `Intl` API.
- **Population / currency / language:** approximate reference figures, compiled for this demo. Population figures are rounded and may differ slightly from the latest census.

## 🤝 Contributing

This is a small static project. Ideas welcome: add more countries, add a favourites list, add °F toggle, or add a day/night indicator based on local time.

## 📄 License

MIT — free to use, copy and adapt.
