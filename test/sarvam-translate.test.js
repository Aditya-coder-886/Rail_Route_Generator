const assert = require("node:assert/strict");
const test = require("node:test");
const { TranslationError, targetLanguageCodes, translateTexts } = require("../lib/sarvam-translate");

test("translates texts with Sarvam's full-language model and regional language codes", async () => {
  const requests = [];
  const translatedTexts = await translateTexts(
    ["Charlapalli", "Kamakhya"],
    "as",
    "test-key",
    async (url, options) => {
      requests.push({ url, options });
      return {
        ok: true,
        json: async () => ({
          translated_text: `অসমীয়া ${JSON.parse(options.body).input}`,
        }),
      };
    },
  );

  assert.equal(requests.length, 2);
  assert.equal(requests[0].url, "https://api.sarvam.ai/translate");
  assert.equal(requests[0].options.headers["api-subscription-key"], "test-key");
  assert.deepEqual(JSON.parse(requests[0].options.body), {
    input: "Charlapalli",
    source_language_code: "en-IN",
    target_language_code: "as-IN",
    model: "sarvam-translate:v1",
    mode: "formal",
  });
  assert.deepEqual(translatedTexts, ["অসমীয়া Charlapalli", "অসমীয়া Kamakhya"]);
  assert.equal(targetLanguageCodes.or, "od-IN");
  assert.equal(Object.keys(targetLanguageCodes).length, 22);
});

test("reports missing keys without making a provider request", async () => {
  await assert.rejects(
    translateTexts(["Station"], "hi", "", async () => {
      throw new Error("Should not call Sarvam without a configured key.");
    }),
    (error) => error instanceof TranslationError
      && error.status === 503
      && error.code === "SARVAM_API_KEY_NOT_CONFIGURED",
  );
});

test("surfaces quota failures without exposing provider credentials", async () => {
  await assert.rejects(
    translateTexts(["Station"], "hi", "private-test-key", async () => ({
      ok: false,
      status: 429,
      json: async () => ({ error: { message: "quota exceeded" } }),
    })),
    (error) => error instanceof TranslationError
      && error.status === 502
      && !error.message.includes("private-test-key"),
  );
});

test("rejects unsupported language codes and oversized requests", async () => {
  await assert.rejects(
    translateTexts(["Station"], "xx", "test-key"),
    (error) => error instanceof TranslationError && error.status === 400,
  );
  await assert.rejects(
    translateTexts(["x".repeat(2001)], "hi", "test-key"),
    (error) => error instanceof TranslationError && error.status === 400,
  );
});
