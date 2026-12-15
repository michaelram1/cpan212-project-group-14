# City Weather API

**CPAN 212 — Assignment 1**  
**Student:** Michael Rameshwar

A Node.js 24 and Express 5 REST API that uses [Open-Meteo](https://open-meteo.com/) to get current weather and a three-day forecast for a city. The application also compares weather across two to five cities, continues returning results when individual cities fail, handles upstream errors and timeouts, and caches successful results in memory.

## Requirements

- Node.js **24** (check with `node -v`)
- npm
- Express **^5.2.1** (installed using `npm install`; no other runtime dependencies)
- No Open-Meteo API key required

## Installation and running

1. Clone or download the repository and open its root folder in VS Code.
2. Install dependencies:

   ```bash
   npm install
   ```

3. Copy the environment example file to `.env` (optional; defaults also work without it).

   **Windows PowerShell:**

   ```powershell
   Copy-Item .env.example .env
   ```

   **Git Bash / macOS / Linux:**

   ```bash
   cp .env.example .env
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. In a browser, open `http://localhost:4000/api/weather?city=Toronto`.

For the production-style start used during grading, run:

```bash
npm start
```

The app must run with its default settings **without** an `.env` file. The default port is **4000**.

## Environment variables

These are the defaults when a variable is not set:

| Variable | Default | Description |
| --- | --- | --- |
| `PORT` | `4000` | Local HTTP server port |
| `GEOCODING_URL` | `https://geocoding-api.open-meteo.com/v1` | Open-Meteo geocoding base URL |
| `FORECAST_URL` | `https://api.open-meteo.com/v1` | Open-Meteo forecast base URL |
| `UPSTREAM_TIMEOUT_MS` | `5000` | Maximum time for each upstream request, in milliseconds |
| `CACHE_TTL_SECONDS` | `600` | How long successful city lookups stay cached, in seconds |

The `.env` file and `node_modules/` are excluded from Git. Only `.env.example` should be committed.

## API endpoints

### GET `/api/weather?city=Toronto`

Returns current conditions and a three-day daily forecast for one city.

**Example:** `http://localhost:4000/api/weather?city=Toronto`

A successful response has HTTP **200** and the following structure:

- `data.location`: city name, region, country, latitude, longitude, and timezone
- `data.current`: local time, temperature in °C, feels-like temperature in °C, humidity percentage, wind speed in km/h, weather code, and conditions
- `data.daily`: exactly three forecast entries with date, minimum and maximum temperatures, precipitation chance, weather code, and conditions
- `data.fetchedAt`: the original time the weather was fetched
- `data.cached`: `false` for a new fetch, `true` for a cache hit
- `attribution`: `Weather data by Open-Meteo.com (https://open-meteo.com/)`

An invalid `city` parameter returns HTTP **400**, an unknown city returns **404**, an upstream failure returns **502**, and a timeout returns **504**.

### GET `/api/compare?cities=Toronto,Vancouver,Halifax`

Looks up **two to five distinct cities concurrently**. Comparisons use the same weather lookup and cache as `/api/weather`.

**Example:** `http://localhost:4000/api/compare?cities=Toronto,Vancouver,Halifax`

A valid request returns HTTP **200**, including when an individual city cannot be found or an upstream request fails. The response contains:

- `data.cities`: results in the requested order; each has `city`, `ok`, and either `weather` or an `error` with `status` and `message`
- `data.summary.succeeded` and `data.summary.failed`: counts of successful and failed city lookups
- `data.summary.warmest` and `data.summary.coldest`: names of the successful cities with the highest and lowest **current** temperature; the first city wins a tie, and both are `null` if all cities fail
- `attribution`: credit to Open-Meteo

Invalid comparison input (missing names, an empty name, fewer than two or more than five cities, or duplicates ignoring capitalization) returns HTTP **400**.

### GET `/api/cache/stats`

Returns HTTP **200** with cache usage statistics.

**Example:** `http://localhost:4000/api/cache/stats`

```json
{
  "data": {
    "entries": 0,
    "hits": 0,
    "misses": 0,
    "ttlSeconds": 600
  }
}
```

The counts shown above are illustrative and change as requests are made. `entries` counts only unexpired records. Each valid city lookup counts as a hit or miss. Failed lookups are not cached.

## Error handling

All errors use a JSON `error` object. Validation errors include `details.city` or `details.cities`. Other errors do not include `details`.

| HTTP status | Meaning |
| --- | --- |
| `400` | Invalid query parameters |
| `404` | City not found or unknown API route |
| `502` | Open-Meteo network error, non-2xx response, or invalid JSON |
| `504` | Open-Meteo request timed out |
| `500` | Unexpected internal error; logged on the server without exposing a stack trace to clients |

## Testing

Start a **fresh server** with the default configuration. Run the following **10 curl commands in order** in **Git Bash on Windows**. Each test lists the expected HTTP status on a freshly started server. The second Toronto response should have `cached: true` and preserve the first response's `fetchedAt` value. Real weather numbers will vary.

```bash
# 1. Weather for a city — expected 200
curl -i "http://localhost:4000/api/weather?city=Toronto"

# 2. The same city again (cached) — expected 200
curl -i "http://localhost:4000/api/weather?city=Toronto"

# 3. Weather without a city — expected 400
curl -i "http://localhost:4000/api/weather"

# 4. A city that does not exist — expected 404
curl -i "http://localhost:4000/api/weather?city=Qwertyville"

# 5. Compare three cities — expected 200
curl -i "http://localhost:4000/api/compare?cities=Toronto,Vancouver,Halifax"

# 6. Compare with one unknown city — expected 200
curl -i "http://localhost:4000/api/compare?cities=Toronto,Halifax,Qwertyville"

# 7. Compare too many cities — expected 400
curl -i "http://localhost:4000/api/compare?cities=Toronto,Vancouver,Halifax,Ottawa,Calgary,Montreal"

# 8. Compare with a duplicate city (case-insensitive) — expected 400
curl -i "http://localhost:4000/api/compare?cities=Toronto,toronto"

# 9. Cache statistics — expected 200
curl -i "http://localhost:4000/api/cache/stats"

# 10. Unknown route — expected 404
curl -i "http://localhost:4000/api/unknown"
```

### Additional manual tests

Temporarily edit `.env`, let the development server restart, and perform a city lookup that has not already been cached:

| Temporary setting | Expected behaviour |
| --- | --- |
| `UPSTREAM_TIMEOUT_MS=1` | HTTP **504** on timeout |
| `FORECAST_URL=https://weather.invalid/v1` | HTTP **502** for a network failure |
| `FORECAST_URL=https://api.open-meteo.com/v0` | HTTP **502** for an upstream non-2xx response |
| `CACHE_TTL_SECONDS=5` | A cached answer expires after 5 seconds; the following lookup is a miss |

Restore the default settings after these tests. Also verify missing, repeated, whitespace-only, too-short and too-long city names, as well as empty or duplicate comparison names.

## Data attribution

Weather and geocoding information are provided by **[Open-Meteo](https://open-meteo.com/)**.

Weather data by Open-Meteo.com (https://open-meteo.com/)

## AI use disclosure

**Tool used:** ChatGPT (OpenAI).

ChatGPT was used to interpret the assignment requirements, generate example code and substantial portions of the weather lookup, caching, validation, routing and error-handling implementations, help with troubleshooting and testing instructions, and draft this README. Any code submitted must be reviewed, understood and tested by the student. This disclosure should be updated before submission if the actual AI usage differs.
