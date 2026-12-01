// World Weather & Timezone Dashboard
// Data: flags from FlagCDN, weather from Open-Meteo (no API key), time from IANA timezones.
// Works by opening index.html or serving the folder with any static host.

const COUNTRIES = [
  { code: "vn", country: "Vietnam", capital: "Hanoi", continent: "Asia", region: "Southeast Asia", population: "98.9 million", currency: "VND — Vietnamese dong", language: "Vietnamese", timezone: "Asia/Ho_Chi_Minh", lat: 21.0278, lon: 105.8342 },
  { code: "jp", country: "Japan", capital: "Tokyo", continent: "Asia", region: "East Asia", population: "125.1 million", currency: "JPY — Japanese yen", language: "Japanese", timezone: "Asia/Tokyo", lat: 35.6762, lon: 139.6503 },
  { code: "kr", country: "South Korea", capital: "Seoul", continent: "Asia", region: "East Asia", population: "51.7 million", currency: "KRW — South Korean won", language: "Korean", timezone: "Asia/Seoul", lat: 37.5665, lon: 126.9780 },
  { code: "cn", country: "China", capital: "Beijing", continent: "Asia", region: "East Asia", population: "1.41 billion", currency: "CNY — Chinese yuan", language: "Mandarin Chinese", timezone: "Asia/Shanghai", lat: 39.9042, lon: 116.4074 },
  { code: "in", country: "India", capital: "New Delhi", continent: "Asia", region: "South Asia", population: "1.43 billion", currency: "INR — Indian rupee", language: "Hindi, English", timezone: "Asia/Kolkata", lat: 28.6139, lon: 77.2090 },
  { code: "th", country: "Thailand", capital: "Bangkok", continent: "Asia", region: "Southeast Asia", population: "71.8 million", currency: "THB — Thai baht", language: "Thai", timezone: "Asia/Bangkok", lat: 13.7563, lon: 100.5018 },
  { code: "sg", country: "Singapore", capital: "Singapore", continent: "Asia", region: "Southeast Asia", population: "5.9 million", currency: "SGD — Singapore dollar", language: "English, Malay, Mandarin", timezone: "Asia/Singapore", lat: 1.3521, lon: 103.8198 },
  { code: "id", country: "Indonesia", capital: "Jakarta", continent: "Asia", region: "Southeast Asia", population: "277.5 million", currency: "IDR — Indonesian rupiah", language: "Indonesian", timezone: "Asia/Jakarta", lat: -6.2088, lon: 106.8456 },
  { code: "us", country: "United States", capital: "Washington, D.C.", continent: "North America", region: "Northern America", population: "335.9 million", currency: "USD — US dollar", language: "English", timezone: "America/New_York", lat: 38.9072, lon: -77.0369 },
  { code: "ca", country: "Canada", capital: "Ottawa", continent: "North America", region: "Northern America", population: "40.1 million", currency: "CAD — Canadian dollar", language: "English, French", timezone: "America/Toronto", lat: 45.4215, lon: -75.6972 },
  { code: "mx", country: "Mexico", capital: "Mexico City", continent: "North America", region: "Central America", population: "129.7 million", currency: "MXN — Mexican peso", language: "Spanish", timezone: "America/Mexico_City", lat: 19.4326, lon: -99.1332 },
  { code: "br", country: "Brazil", capital: "Brasília", continent: "South America", region: "South America", population: "216.4 million", currency: "BRL — Brazilian real", language: "Portuguese", timezone: "America/Sao_Paulo", lat: -15.8267, lon: -47.9218 },
  { code: "ar", country: "Argentina", capital: "Buenos Aires", continent: "South America", region: "South America", population: "46.7 million", currency: "ARS — Argentine peso", language: "Spanish", timezone: "America/Argentina/Buenos_Aires", lat: -34.6037, lon: -58.3816 },
  { code: "cl", country: "Chile", capital: "Santiago", continent: "South America", region: "South America", population: "19.6 million", currency: "CLP — Chilean peso", language: "Spanish", timezone: "America/Santiago", lat: -33.4489, lon: -70.6693 },
  { code: "gb", country: "United Kingdom", capital: "London", continent: "Europe", region: "Northern Europe", population: "67.7 million", currency: "GBP — Pound sterling", language: "English", timezone: "Europe/London", lat: 51.5074, lon: -0.1278 },
  { code: "fr", country: "France", capital: "Paris", continent: "Europe", region: "Western Europe", population: "68.2 million", currency: "EUR — Euro", language: "French", timezone: "Europe/Paris", lat: 48.8566, lon: 2.3522 },
  { code: "de", country: "Germany", capital: "Berlin", continent: "Europe", region: "Western Europe", population: "84.7 million", currency: "EUR — Euro", language: "German", timezone: "Europe/Berlin", lat: 52.52, lon: 13.405 },
  { code: "es", country: "Spain", capital: "Madrid", continent: "Europe", region: "Southern Europe", population: "48.3 million", currency: "EUR — Euro", language: "Spanish", timezone: "Europe/Madrid", lat: 40.4168, lon: -3.7038 },
  { code: "it", country: "Italy", capital: "Rome", continent: "Europe", region: "Southern Europe", population: "58.8 million", currency: "EUR — Euro", language: "Italian", timezone: "Europe/Rome", lat: 41.9028, lon: 12.4964 },
  { code: "ru", country: "Russia", capital: "Moscow", continent: "Europe", region: "Eastern Europe", population: "144.2 million", currency: "RUB — Russian ruble", language: "Russian", timezone: "Europe/Moscow", lat: 55.7558, lon: 37.6173 },
  { code: "au", country: "Australia", capital: "Canberra", continent: "Oceania", region: "Australia & New Zealand", population: "26.6 million", currency: "AUD — Australian dollar", language: "English", timezone: "Australia/Sydney", lat: -35.2809, lon: 149.13 },
  { code: "nz", country: "New Zealand", capital: "Wellington", continent: "Oceania", region: "Australia & New Zealand", population: "5.2 million", currency: "NZD — New Zealand dollar", language: "English, Māori", timezone: "Pacific/Auckland", lat: -41.2865, lon: 174.7762 },
  { code: "eg", country: "Egypt", capital: "Cairo", continent: "Africa", region: "Northern Africa", population: "112.7 million", currency: "EGP — Egyptian pound", language: "Arabic", timezone: "Africa/Cairo", lat: 30.0444, lon: 31.2357 },
  { code: "za", country: "South Africa", capital: "Pretoria", continent: "Africa", region: "Southern Africa", population: "60.4 million", currency: "ZAR — South African rand", language: "English, Zulu, Xhosa", timezone: "Africa/Johannesburg", lat: -25.7479, lon: 28.2293 },
];

// WMO weather codes — https://open-meteo.com/en/docs#weathervariables
const WEATHER_CODES = {
  0: "Clear sky", 1: "Mainly clear", 2: "Partly cloudy", 3: "Overcast",
  45: "Fog", 48: "Depositing rime fog",
  51: "Light drizzle", 53: "Moderate drizzle", 55: "Dense drizzle",
  56: "Light freezing drizzle", 57: "Dense freezing drizzle",
  61: "Slight rain", 63: "Moderate rain", 65: "Heavy rain",
  66: "Light freezing rain", 67: "Heavy freezing rain",
  71: "Slight snow", 73: "Moderate snow", 75: "Heavy snow", 77: "Snow grains",
  80: "Slight rain showers", 81: "Moderate rain showers", 82: "Violent rain showers",
  85: "Slight snow showers", 86: "Heavy snow showers",
  95: "Thunderstorm", 96: "Thunderstorm with slight hail", 99: "Thunderstorm with heavy hail",
};
const WEATHER_EMOJI = (code) => {
  if (code === 0 || code === 1) return "☀️";
  if (code === 2) return "⛅";
  if (code === 3) return "☁️";
  if (code === 45 || code === 48) return "🌫️";
  if (code >= 51 && code <= 57) return "🌦️";
  if ((code >= 61 && code <= 67) || (code >= 80 && code <= 82)) return "🌧️";
  if ((code >= 71 && code <= 77) || code === 85 || code === 86) return "❄️";
  if (code >= 95) return "⛈️";
  return "🌤️";
};

const state = { query: "", continent: "All", sort: "default", selected: "vn", weather: {} };

function flagUrl(code) { return `https://flagcdn.com/w160/${code}.png`; }
function esc(s) { return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])); }

function formatTime(tz, now = new Date()) {
  return new Intl.DateTimeFormat("en-GB", { timeZone: tz, hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false }).format(now);
}
function formatDate(tz, now = new Date()) {
  return new Intl.DateTimeFormat("en-GB", { timeZone: tz, weekday: "long", day: "numeric", month: "long", year: "numeric" }).format(now);
}
function utcOffset(tz, now = new Date()) {
  try {
    const parts = new Intl.DateTimeFormat("en-US", { timeZone: tz, timeZoneName: "shortOffset" }).formatToParts(now);
    const p = parts.find((x) => x.type === "timeZoneName");
    return p ? p.value.replace("GMT", "UTC") : "";
  } catch (e) { return ""; }
}
function localTimestamp(tz) {
  // Comparable numeric value for sorting by local time of day.
  const s = new Intl.DateTimeFormat("en-GB", { timeZone: tz, hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false }).format(new Date());
  return s;
}

function getFiltered() {
  let list = COUNTRIES.filter((c) => {
    const q = state.query.trim().toLowerCase();
    const matchesQ = !q || c.country.toLowerCase().includes(q) || c.capital.toLowerCase().includes(q);
    const matchesC = state.continent === "All" || c.continent === state.continent;
    return matchesQ && matchesC;
  });
  if (state.sort === "name") list = [...list].sort((a, b) => a.country.localeCompare(b.country));
  if (state.sort === "time") list = [...list].sort((a, b) => localTimestamp(a.timezone).localeCompare(localTimestamp(b.timezone)));
  if (state.sort === "temp-desc" || state.sort === "temp-asc") {
    list = [...list].sort((a, b) => {
      const ta = state.weather[a.code]?.temperature_2m ?? -999;
      const tb = state.weather[b.code]?.temperature_2m ?? -999;
      return state.sort === "temp-desc" ? tb - ta : ta - tb;
    });
  }
  return list;
}

function weatherHtml(c) {
  const w = state.weather[c.code];
  if (!w) return `<div class="card-weather"><div class="temp">—</div><div class="cond">Loading weather…<br><span>Open-Meteo</span></div></div>`;
  const label = WEATHER_CODES[w.weather_code] || "Unknown";
  return `<div class="card-weather"><div class="temp">${Math.round(w.temperature_2m)}°C</div><div class="cond">${WEATHER_EMOJI(w.weather_code)} ${esc(label)}<br><span>💧 ${w.relative_humidity_2m}% humidity · 💨 ${w.wind_speed_10m} km/h</span></div></div>`;
}

function renderStrip() {
  const strip = document.getElementById("clockStrip");
  const featured = ["vn", "jp", "gb", "us", "au", "br", "eg", "in"];
  strip.innerHTML = featured.map((code) => {
    const c = COUNTRIES.find((x) => x.code === code);
    return `<div class="clock-chip"><div class="city">🇻🇳 ${esc(c.capital)} · ${esc(c.country)}</div><div class="time" data-clock="${c.code}">${formatTime(c.timezone)}</div><div class="tz">${esc(c.timezone)} · ${esc(utcOffset(c.timezone))}</div></div>`;
  }).join("");
}

function renderGrid() {
  const list = getFiltered();
  const grid = document.getElementById("grid");
  document.getElementById("resultCount").textContent = `${list.length} of ${COUNTRIES.length} countries`;
  if (!list.length) {
    grid.innerHTML = `<div class="empty">No countries match your search. Try another country or capital, or clear the continent filter.</div>`;
    return;
  }
  grid.innerHTML = list.map((c) => `
    <article class="card ${state.selected === c.code ? "selected" : ""}" tabindex="0" role="button" data-code="${c.code}" aria-label="${esc(c.country)}">
      <div class="card-top">
        <img src="${flagUrl(c.code)}" alt="Flag of ${esc(c.country)}" loading="lazy">
        <div><h3>${esc(c.country)}</h3><p>🏛️ ${esc(c.capital)} · ${esc(c.region)}</p></div>
        <span class="continent">${esc(c.continent)}</span>
      </div>
      <div class="card-time"><div class="time" data-clock="${c.code}">${formatTime(c.timezone)}</div><div class="date" data-date="${c.code}">${formatDate(c.timezone)} · ${esc(utcOffset(c.timezone))}</div></div>
      ${weatherHtml(c)}
      <div class="meta">
        <div><span>Population</span>${esc(c.population)}</div>
        <div><span>Currency</span>${esc(c.currency)}</div>
        <div><span>Language</span>${esc(c.language)}</div>
        <div><span>Timezone</span>${esc(c.timezone)}</div>
      </div>
    </article>`).join("");
  grid.querySelectorAll(".card").forEach((el) => {
    el.addEventListener("click", () => selectCountry(el.dataset.code));
    el.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); selectCountry(el.dataset.code); } });
  });
}

function renderDetail() {
  const panel = document.getElementById("detail");
  const c = COUNTRIES.find((x) => x.code === state.selected);
  if (!c) { panel.classList.remove("open"); panel.innerHTML = ""; return; }
  const w = state.weather[c.code];
  const weatherLine = w
    ? `${WEATHER_EMOJI(w.weather_code)} ${WEATHER_CODES[w.weather_code] || "Unknown"} — ${Math.round(w.temperature_2m)}°C, ${w.relative_humidity_2m}% humidity, wind ${w.wind_speed_10m} km/h`
    : "Loading live weather from Open-Meteo…";
  panel.classList.add("open");
  panel.innerHTML = `
    <div class="detail-head">
      <img src="${flagUrl(c.code)}" alt="Flag of ${esc(c.country)}">
      <div>
        <h2>${esc(c.country)} — ${esc(c.capital)}</h2>
        <p>${esc(c.region)} · ${esc(c.continent)} · IANA timezone: ${esc(c.timezone)}</p>
        <div class="big-time" data-clock="${c.code}">${formatTime(c.timezone)}</div>
        <p>${formatDate(c.timezone)} · ${esc(utcOffset(c.timezone))}</p>
      </div>
      <button class="close-btn" id="closeDetail" type="button">✕ Close</button>
    </div>
    <div class="detail-grid">
      <div><span>Weather now</span><b>${esc(weatherLine)}</b></div>
      <div><span>Population</span><b>${esc(c.population)}</b></div>
      <div><span>Currency</span><b>${esc(c.currency)}</b></div>
      <div><span>Language</span><b>${esc(c.language)}</b></div>
      <div><span>Capital</span><b>${esc(c.capital)}</b></div>
      <div><span>Coordinates</span><b>${c.lat.toFixed(4)}°, ${c.lon.toFixed(4)}°</b></div>
    </div>`;
  document.getElementById("closeDetail").addEventListener("click", () => {
    state.selected = null; renderDetail(); renderGrid();
  });
}

function selectCountry(code) {
  state.selected = code;
  renderDetail(); renderGrid();
  document.getElementById("detail").scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function tickClocks() {
  const now = new Date();
  document.querySelectorAll("[data-clock]").forEach((el) => {
    const c = COUNTRIES.find((x) => x.code === el.dataset.clock);
    if (c) el.textContent = formatTime(c.timezone, now);
  });
  document.querySelectorAll("[data-date]").forEach((el) => {
    const c = COUNTRIES.find((x) => x.code === el.dataset.date);
    if (c) el.textContent = `${formatDate(c.timezone, now)} · ${utcOffset(c.timezone, now)}`;
  });
}

async function loadWeather() {
  // Open-Meteo allows multiple locations in one request, but per-capital
  // requests keep the code simple and cache-friendly. Run in small batches.
  const batchSize = 6;
  for (let i = 0; i < COUNTRIES.length; i += batchSize) {
    const batch = COUNTRIES.slice(i, i + batchSize);
    await Promise.all(batch.map(async (c) => {
      try {
        const url = `https://api.open-meteo.com/v1/forecast?latitude=${c.lat}&longitude=${c.lon}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m`;
        const res = await fetch(url);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        if (data.current) state.weather[c.code] = data.current;
      } catch (e) {
        // Keep the card usable without weather — clocks still work offline.
        console.warn("Weather unavailable for", c.country, e);
      }
    }));
    renderGrid(); renderDetail();
  }
  renderGrid(); renderDetail();
}

function init() {
  document.getElementById("totalCount").textContent = COUNTRIES.length;
  const search = document.getElementById("search");
  search.addEventListener("input", () => { state.query = search.value; renderGrid(); });
  document.getElementById("sort").addEventListener("change", (e) => { state.sort = e.target.value; renderGrid(); });
  document.querySelectorAll("[data-continent]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-continent]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.continent = btn.dataset.continent;
      renderGrid();
    });
  });
  document.getElementById("refreshWeather").addEventListener("click", () => loadWeather());
  renderStrip(); renderGrid(); renderDetail();
  setInterval(tickClocks, 1000);
  loadWeather();
  // Refresh weather every 15 minutes.
  setInterval(loadWeather, 15 * 60 * 1000);
}

document.addEventListener("DOMContentLoaded", init);
