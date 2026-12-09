const stationZones = require("./station-zones.json");

function normalizeStationName(name) {
  return typeof name === "string" ? name.toLowerCase().replace(/[^a-z0-9]/g, "") : "";
}

function lookupStationZone(code, name) {
  if (typeof code !== "string") return "";
  const entries = stationZones[code.trim().toUpperCase()];
  if (!Array.isArray(entries) || entries.length === 0) return "";

  const zones = [...new Set(entries.map((entry) => entry.zone))];
  if (zones.length === 1) return zones[0];

  const normalizedName = normalizeStationName(name);
  if (!normalizedName) return "";
  const matchingZones = [...new Set(entries
    .filter((entry) => normalizeStationName(entry.name) === normalizedName)
    .map((entry) => entry.zone))];
  return matchingZones.length === 1 ? matchingZones[0] : "";
}

function enrichTrainResponse(payload) {
  if (!Array.isArray(payload?.data?.route)) return payload;

  for (const stop of payload.data.route) {
    if (!stop || typeof stop !== "object" || Array.isArray(stop)) continue;
    const station = stop.station;
    if (!station || typeof station !== "object" || Array.isArray(station)) continue;

    const stationZone = typeof station.zone === "string" ? station.zone.trim() : "";
    const stopZone = typeof stop.zone === "string" ? stop.zone.trim() : "";
    const zone = stationZone || stopZone || lookupStationZone(station.code, station.name);
    if (zone) station.zone = zone;
  }

  return payload;
}

module.exports = { enrichTrainResponse, lookupStationZone };
