# Design: Weather Briefing MCP

## Pitch
Many people need a quick weather check throughout the day but don't want to open a separate app or browser tab. This MCP server exposes weather tools that an AI assistant can call directly, so users can ask about current conditions or upcoming forecasts in natural conversation. It targets everyday users — students, employees, or anyone planning their day — who just want a fast, reliable answer about the weather in any city, without extra steps.

## User & Demo Story
On Demo Day, a user asks the assistant, "What's the weather like in Hebron right now, and should I bring an umbrella tomorrow?" The assistant first calls `search_city` to resolve "Hebron" to coordinates, then calls `get_weather` to fetch current conditions, and `get_forecast` to check tomorrow's forecast. It replies with the current temperature and conditions, plus a note on tomorrow's chance of rain — all without the user leaving the conversation.

## Tool Inventory

| tool_name | description | inputs | output (shape) | priority |
|---|---|---|---|---|
| search_city | Resolves a city name to geographic coordinates | city: string | { name, country, latitude, longitude } | P0 |
| get_weather | Returns current weather conditions for a location | latitude: number, longitude: number | { temperature, conditions, humidity, windSpeed } | P0 |
| get_forecast | Returns a multi-day weather forecast for a location | latitude: number, longitude: number, days: number | { forecast: [{ date, minTemp, maxTemp, conditions }] } | P0 |
| save_favorite_city | Saves a city as a favorite for quick access later | city: string | { success: boolean, savedCity: string } | P1 |
| list_favorite_cities | Returns the list of previously saved favorite cities | (none) | { favorites: string[] } | P1 |
| compare_weather | Compares current weather between two cities | city1: string, city2: string | { city1: {...}, city2: {...} } | P1 |

## Out of Scope
- No user authentication or accounts — the server is single-user, local use only
- No paid weather APIs or API keys — only the free Open-Meteo API is used
- No mobile or web UI — interaction happens only through the MCP client (e.g. Claude Desktop / Inspector)
- No historical weather data or climate analytics — only current conditions and short-term forecasts

## Success Criteria
- [ ] `search_city` correctly resolves a real city name (e.g. "Hebron") to valid coordinates
- [ ] `get_weather` returns live current conditions for those coordinates from the Open-Meteo API
- [ ] `get_forecast` returns a multi-day forecast with at least temperature and conditions per day

## Risks
1. **Open-Meteo API downtime or rate limiting during the live demo** — Mitigation: cache the last successful response locally as a fallback, and test the demo flow beforehand with a stable internet connection.
2. **Ambiguous city names (e.g. multiple cities with the same name)** — Mitigation: `search_city` will return the top match with its country name shown, and the user can specify country if needed.