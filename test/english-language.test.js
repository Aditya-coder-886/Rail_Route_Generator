const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const vm = require("node:vm");

const appPath = path.join(__dirname, "..", "public", "app.js");
const htmlPath = path.join(__dirname, "..", "public", "index.html");

test("English is available and formats output for both language slots", () => {
  const html = fs.readFileSync(htmlPath, "utf8");
  for (const id of ["rl1-select", "rl2-select"]) {
    const match = html.match(new RegExp(`<select id="${id}"[^>]*>([\\s\\S]*?)</select>`));
    assert.ok(match, `${id} selector exists`);
    assert.match(match[1], /<option value="en">English<\/option>/);
  }

  const source = fs.readFileSync(appPath, "utf8");
  const context = { document: { querySelector: () => ({ addEventListener() {} }) } };
  vm.runInNewContext(`${source}
globalThis.englishLanguage = {
  name: languageNames.en,
  welcome: welcomeMessages.en,
  boardThanks: regionalBoardText.en.thanks,
  trainNumber: spellTrainNumber(12919, "en"),
  route: formatRegionalRoute("en", "Source", "Destination"),
  trainWelcome: formatRegionalMessage("en", "trainWelcome", {
    number: "one two nine one nine",
    name: "EXPRESS",
  }),
  finalMessage: lastStationMessages.en,
};`, context);

  assert.equal(context.englishLanguage.name, "ENGLISH");
  assert.equal(context.englishLanguage.trainNumber, "one two nine one nine");
  assert.equal(context.englishLanguage.route, "FROM Source TO Destination");
  assert.equal(context.englishLanguage.trainWelcome, "WELCOME TO TRAIN NO. one two nine one nine EXPRESS");
  assert.ok(context.englishLanguage.welcome);
  assert.ok(context.englishLanguage.boardThanks);
  assert.ok(context.englishLanguage.finalMessage);
});

test("Hindi train and route fields are dynamic even when neither slot is Hindi", () => {
  const source = fs.readFileSync(appPath, "utf8");
  const context = { document: { querySelector: () => ({ addEventListener() {} }) } };
  vm.runInNewContext(`${source}
globalThis.buildRouteTemplate = buildTemplate;`, context);

  const englishData = {
    train: {
      number: "12345",
      name: "EXPRESS",
      source: { name: "Origin" },
      destination: { name: "Destination" },
    },
    route: [
      { sequence: 1, station: { code: "ORG", name: "Origin" }, distance: 1.9 },
      { sequence: 2, station: { code: "DST", name: "Destination" }, distance: 154.9 },
    ],
  };
  const hindiData = {
    train: {
      number: "12345",
      name: "एक्सप्रेस",
      source: { name: "प्रारंभ" },
      destination: { name: "गंतव्य" },
    },
    route: [
      { sequence: 1, station: { code: "ORG", name: "प्रारंभ" } },
      { sequence: 2, station: { code: "DST", name: "गंतव्य" } },
    ],
  };
  const template = {
    routeData: {
      st_list: [
        { tr_nm_hi: "OLD NAME", tr_route_hi: "OLD ROUTE" },
        { tr_nm_hi: "OLD NAME", tr_route_hi: "OLD ROUTE" },
      ],
    },
  };

  const output = context.buildRouteTemplate(
    template,
    englishData,
    englishData,
    englishData,
    hindiData,
    "en",
    "en",
  );
  for (const stop of output.routeData.st_list) {
    assert.equal(stop.tr_nm_en, "EXPRESS");
    assert.equal(stop.tr_route_en, "FROM ORIGIN TO DESTINATION");
    assert.equal(stop.tr_nm_hi, "एक्सप्रेस");
    assert.equal(stop.tr_route_hi, "प्रारंभ से गंतव्य तक");
  }
  assert.equal(output.routeData.st_list[0].dist_km, 1);
  assert.equal(output.routeData.st_list[1].dist_km, 154);
});
