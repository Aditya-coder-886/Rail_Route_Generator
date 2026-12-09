const test = require("node:test");
const assert = require("node:assert/strict");
const { enrichTrainResponse, lookupStationZone } = require("../lib/station-zones");

test("looks up a station zone by code", () => {
  assert.equal(lookupStationZone("mfp", "Muzaffarpur Jn"), "ECR");
});

test("uses a station name to disambiguate reused station codes", () => {
  assert.equal(lookupStationZone("MDU", "Madurai Jn"), "SR");
  assert.equal(lookupStationZone("MDU", "Unknown station"), "");
});

test("enriches route stations while preserving API zones", () => {
  const payload = {
    data: {
      route: [
        { station: { code: "MFP", name: "Muzaffarpur Jn" } },
        { station: { code: "VSKP", name: "Visakhapatnam", zone: "API-ZONE" } },
        { zone: "STOP-ZONE", station: { code: "BJU", name: "Barauni Jn" } },
        { station: { code: "UNKNOWN", name: "Unknown station" } },
      ],
    },
  };

  assert.equal(enrichTrainResponse(payload), payload);
  assert.equal(payload.data.route[0].station.zone, "ECR");
  assert.equal(payload.data.route[1].station.zone, "API-ZONE");
  assert.equal(payload.data.route[2].station.zone, "STOP-ZONE");
  assert.equal("zone" in payload.data.route[3].station, false);
});
