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
  const rl2Data = {
    train: {
      number: "12345",
      name: "EXPRESS",
      source: { name: "Origin" },
      destination: { name: "Destination" },
    },
    route: [
      { sequence: 1, station: { code: "ORG", name: "आरंभ" } },
      { sequence: 2, station: { code: "DST", name: "गंतव्य" } },
    ],
  };
  const welcomeFields = {
    w_msg1_hi: "welcome 1 hi",
    w_msg2_hi: "welcome 2 hi",
    w_msg3_hi: "welcome 3 hi",
    w_msg1_en: "welcome 1 en",
    w_msg2_en: "welcome 2 en",
    w_msg3_en: "welcome 3 en",
    w_msg_rl1: "welcome rl1",
    w_msg1_rl1: "welcome 1 rl1",
    w_msg2_rl1: "welcome 2 rl1",
    w_msg3_rl1: "welcome 3 rl1",
    w_msg_rl2: "welcome rl2",
    w_msg1_rl2: "welcome 1 rl2",
    w_msg2_rl2: "welcome 2 rl2",
    w_msg3_rl2: "welcome 3 rl2",
  };
  const template = {
    routeData: {
      st_list: [
        { ...welcomeFields, tr_nm_hi: "OLD NAME", tr_route_hi: "OLD ROUTE" },
        { ...welcomeFields, tr_nm_hi: "OLD NAME", tr_route_hi: "OLD ROUTE" },
      ],
    },
  };

  const output = context.buildRouteTemplate(
    template,
    englishData,
    englishData,
    rl2Data,
    hindiData,
    "en",
    "hi",
  );
  for (const stop of output.routeData.st_list) {
    assert.equal(stop.tr_nm_en, "EXPRESS");
    assert.equal(stop.tr_route_en, "FROM ORIGIN TO DESTINATION");
    assert.equal(stop.tr_nm_hi, "एक्सप्रेस");
    assert.equal(stop.tr_route_hi, "प्रारंभ से गंतव्य तक");
  }
  assert.equal(output.routeData.st_list[0].dist_km, 1);
  assert.equal(output.routeData.st_list[1].dist_km, 154);
  assert.equal(output.routeData.st_list[0].st_name_rl2, "आरंभ");
  assert.equal(output.routeData.st_list[1].st_name_rl2, "गंतव्य");
  for (const field of [
    "w_msg1_hi",
    "w_msg2_hi",
    "w_msg3_hi",
    "w_msg1_en",
    "w_msg2_en",
    "w_msg3_en",
    "w_msg_rl1",
    "w_msg1_rl1",
    "w_msg2_rl1",
    "w_msg3_rl1",
    "w_msg_rl2",
    "w_msg1_rl2",
    "w_msg2_rl2",
    "w_msg3_rl2",
  ]) {
    assert.ok(output.routeData.st_list[0][field] !== undefined, `${field} remains on the first station`);
    assert.equal(output.routeData.st_list[1][field], undefined, `${field} is removed from the last station`);
  }
});

test("keeps untranslated RL2 fields blank until English fallback values are localized", () => {
  const source = fs.readFileSync(appPath, "utf8");
  const context = { document: { querySelector: () => ({ addEventListener() {} }) } };
  vm.runInNewContext(`${source}
globalThis.buildRouteTemplate = buildTemplate;`, context);

  const makeData = (stationNames) => ({
    train: {
      number: "15673",
      name: "EXPRESS",
      source: { name: stationNames[0] },
      destination: { name: stationNames[3] },
    },
    route: stationNames.map((name, index) => ({
      sequence: index + 1,
      station: { code: `ST${index + 1}`, name },
    })),
  });

  const englishData = makeData(["Charlapalli", "Alpha", "Beta", "Kamakhya"]);
  const hindiData = makeData(["चारलापल्ली", "अल्फा", "बीटा", "कामाख्या"]);
  const rl2Data = makeData(["चरलापल्लि", "Alpha", "Beta", null]);
  englishData.route[1].station.name = null;
  rl2Data.train.name = "";
  const template = {
    routeData: {
      st_list: [
        { st_name_en: "Old Origin", tr_nm_hi: "OLD", tr_route_hi: "OLD" },
        { st_name_en: "Old Alpha", tr_nm_hi: "OLD", tr_route_hi: "OLD" },
        { st_name_en: "OLD BETA", tr_nm_hi: "OLD", tr_route_hi: "OLD" },
        { st_name_en: "OLD DESTINATION", tr_nm_hi: "OLD", tr_route_hi: "OLD" },
      ],
    },
  };

  const output = context.buildRouteTemplate(
    template,
    englishData,
    englishData,
    rl2Data,
    hindiData,
    "en",
    "as",
  );

  assert.equal(output.routeData.st_list[0].st_name_en, "CHARLAPALLI");
  assert.equal(output.routeData.st_list[1].st_name_en, "OLD ALPHA");
  assert.equal(output.routeData.st_list[0].st_name_rl2, "चरलापल्लि");
  assert.equal(output.routeData.st_list[3].st_name_en, "KAMAKHYA");
  assert.equal(output.routeData.st_list[3].st_name_rl2, "Kamakhya");
  for (const stop of output.routeData.st_list) {
    assert.equal(stop.tr_nm_rl2, "");
    assert.equal(stop.tr_route_rl2, "");
    assert.equal(stop.tr_via_rl2, "");
  }

  const localizedRl2Data = makeData(["চৰলাপল্লী", "আলফা", "বিটা", "কামাখ্যা"]);
  localizedRl2Data.train.name = "অসম এক্সপ্ৰেছ";
  const localizedOutput = context.buildRouteTemplate(
    template,
    englishData,
    englishData,
    localizedRl2Data,
    hindiData,
    "en",
    "as",
  );
  const firstStop = localizedOutput.routeData.st_list[0];
  assert.equal(firstStop.tr_nm_rl2, "অসম এক্সপ্ৰেছ");
  assert.equal(firstStop.tr_route_rl2, "চৰলাপল্লী ৰ পৰা কামাখ্যালৈ");
  assert.equal(firstStop.tr_via_rl2, "আলফা, বিটা");
});

test("translates only missing or English RL2 fields and reuses duplicate source text", async () => {
  const source = fs.readFileSync(appPath, "utf8");
  const requests = [];
  const context = {
    document: { querySelector: () => ({ addEventListener() {} }) },
    fetch: async (url, options) => {
      const request = JSON.parse(options.body);
      requests.push({ url, request });
      return {
        ok: true,
        json: async () => ({
          success: true,
          translatedTexts: request.texts.map((text) => `অসমীয়া ${text}`),
        }),
      };
    },
  };
  vm.runInNewContext(`${source}
globalThis.translateRl2 = translateMissingRl2Values;
globalThis.buildRouteTemplate = buildTemplate;`, context);

  const englishData = {
    train: {
      name: "Charlapalli Kamakhya Amrit Bharat Express",
      source: { name: "Origin" },
      destination: { name: "Destination" },
    },
    route: [
      { sequence: 1, station: { code: "ORG", name: "Origin" } },
      { sequence: 2, station: { code: "MID", name: "Alpha" } },
      { sequence: 3, station: { code: "MID2", name: "Beta" } },
      { sequence: 4, station: { code: "DST", name: "Destination" } },
    ],
  };
  const rl2Data = {
    train: {
      name: "EXPRESS",
      source: { name: "Origin" },
      destination: { name: "Destination" },
    },
    route: [
      { sequence: 1, station: { code: "ORG", name: "Origin" } },
      { sequence: 2, station: { code: "MID", name: "আলফা" } },
      { sequence: 3, station: { code: "MID2", name: "Beta" } },
      { sequence: 4, station: { code: "DST", name: null } },
    ],
  };
  const hindiData = {
    train: {
      name: "এক্সপ্রেস",
      source: { name: "উৎস" },
      destination: { name: "গন্তব্য" },
    },
    route: [
      { sequence: 1, station: { code: "ORG", name: "উৎস" } },
      { sequence: 2, station: { code: "MID", name: "আলফা" } },
      { sequence: 3, station: { code: "MID2", name: "বিটা" } },
      { sequence: 4, station: { code: "DST", name: "গন্তব্য" } },
    ],
  };

  const translation = await context.translateRl2(englishData, rl2Data, "as", undefined);
  const output = translation.data;

  assert.equal(translation.error, "");
  assert.equal(requests.length, 1);
  assert.equal(requests[0].url, "/api/translate");
  assert.deepEqual(Array.from(requests[0].request.texts), [
    "Charlapalli Kamakhya Amrit Bharat Express",
    "Origin",
    "Destination",
    "Beta",
  ]);
  assert.equal(requests[0].request.targetLanguage, "as");
  assert.equal(output.train.name, "অসমীয়া Charlapalli Kamakhya Amrit Bharat Express");
  assert.equal(output.train.source.name, "অসমীয়া Origin");
  assert.equal(output.train.destination.name, "অসমীয়া Destination");
  assert.equal(output.route[0].station.name, "অসমীয়া Origin");
  assert.equal(output.route[1].station.name, "আলফা");
  assert.equal(output.route[2].station.name, "অসমীয়া Beta");
  assert.equal(output.route[3].station.name, "অসমীয়া Destination");
  assert.equal(rl2Data.train.name, "EXPRESS");

  const routeTemplate = context.buildRouteTemplate(
    { routeData: { st_list: [{}, {}, {}, {}] } },
    englishData,
    englishData,
    output,
    hindiData,
    "en",
    "as",
  );
  const firstStop = routeTemplate.routeData.st_list[0];
  assert.equal(firstStop.tr_nm_rl2, "অসমীয়া Charlapalli Kamakhya Amrit Bharat Express");
  assert.equal(firstStop.tr_route_rl2, "অসমীয়া Origin ৰ পৰা অসমীয়া Destinationলৈ");
  assert.equal(firstStop.tr_via_rl2, "আলফা, অসমীয়া Beta");
  assert.equal(firstStop.st_name_rl2, "অসমীয়া Origin");

  context.fetch = async () => ({
    ok: false,
    status: 502,
    json: async () => ({
      success: false,
      error: { message: "Sarvam translation failed (429)." },
    }),
  });
  const failedTranslation = await context.translateRl2(englishData, rl2Data, "as", undefined);
  assert.equal(failedTranslation.error, "Sarvam translation failed (429).");
  assert.equal(failedTranslation.data.train.name, "");
  assert.equal(failedTranslation.data.train.source.name, "");
  assert.equal(failedTranslation.data.route[0].station.name, "");

  const failedExport = context.buildRouteTemplate(
    { routeData: { st_list: [{}, {}, {}, {}] } },
    englishData,
    englishData,
    failedTranslation.data,
    hindiData,
    "en",
    "as",
    true,
  );
  const failedFirstStop = failedExport.routeData.st_list[0];
  assert.equal(failedFirstStop.tr_nm_rl2, "");
  assert.equal(failedFirstStop.tr_route_rl2, "");
  assert.equal(failedFirstStop.tr_via_rl2, "আলফা");
  assert.equal(failedFirstStop.st_name_rl2, "");
});
