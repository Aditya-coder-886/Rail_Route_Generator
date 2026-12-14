const targetLanguageCodes = {
  as: "as-IN",
  bn: "bn-IN",
  brx: "brx-IN",
  doi: "doi-IN",
  gu: "gu-IN",
  hi: "hi-IN",
  kn: "kn-IN",
  ks: "ks-IN",
  kok: "kok-IN",
  mai: "mai-IN",
  ml: "ml-IN",
  mni: "mni-IN",
  mr: "mr-IN",
  ne: "ne-IN",
  or: "od-IN",
  pa: "pa-IN",
  sa: "sa-IN",
  sat: "sat-IN",
  sd: "sd-IN",
  ta: "ta-IN",
  te: "te-IN",
  ur: "ur-IN",
};

const maximumTexts = 100;
const maximumInputLength = 2000;
const maximumConcurrentRequests = 3;

class TranslationError extends Error {
  constructor(status, code, message) {
    super(message);
    this.status = status;
    this.code = code;
  }
}

async function translateOne(input, targetLanguage, apiKey, fetchImpl) {
  let response;
  try {
    response = await fetchImpl("https://api.sarvam.ai/translate", {
      method: "POST",
      headers: {
        "api-subscription-key": apiKey,
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        input,
        source_language_code: "en-IN",
        target_language_code: targetLanguageCodes[targetLanguage],
        model: "sarvam-translate:v1",
        mode: "formal",
      }),
      signal: AbortSignal.timeout(20000),
    });
  } catch {
    throw new TranslationError(502, "SARVAM_UNAVAILABLE", "Could not reach Sarvam. Check your connection and try again.");
  }

  let payload;
  try {
    payload = await response.json();
  } catch {
    throw new TranslationError(502, "INVALID_TRANSLATION_RESPONSE", "Sarvam returned an invalid response.");
  }

  if (!response.ok) {
    const status = response.status === 401 || response.status === 403 ? 503 : 502;
    const code = status === 503 ? "SARVAM_AUTHENTICATION_FAILED" : "SARVAM_TRANSLATION_FAILED";
    const message = status === 503
      ? "Sarvam rejected the API key. Check SARVAM_API_KEY in your environment."
      : `Sarvam translation failed (${response.status}). Check your account quota and try again.`;
    throw new TranslationError(status, code, message);
  }

  if (typeof payload?.translated_text !== "string" || !payload.translated_text.trim()) {
    throw new TranslationError(502, "INVALID_TRANSLATION_RESPONSE", "Sarvam did not return translated text.");
  }
  return payload.translated_text.trim();
}

async function translateTexts(texts, targetLanguage, apiKey, fetchImpl = fetch) {
  if (!Array.isArray(texts) || texts.length === 0 || texts.length > maximumTexts) {
    throw new TranslationError(400, "INVALID_TRANSLATION_INPUT", `Submit between 1 and ${maximumTexts} texts to translate.`);
  }
  if (!Object.hasOwn(targetLanguageCodes, targetLanguage)) {
    throw new TranslationError(400, "UNSUPPORTED_TRANSLATION_LANGUAGE", "Choose a supported regional language for RL2.");
  }
  if (!texts.every((text) => typeof text === "string" && text.trim() && text.length <= maximumInputLength)) {
    throw new TranslationError(400, "INVALID_TRANSLATION_INPUT", `Each text must contain 1 to ${maximumInputLength} characters.`);
  }
  if (typeof apiKey !== "string" || !apiKey.trim()) {
    throw new TranslationError(503, "SARVAM_API_KEY_NOT_CONFIGURED", "Add SARVAM_API_KEY to your .env file, then restart the app.");
  }

  const translated = new Array(texts.length);
  let nextIndex = 0;
  const workers = Array.from(
    { length: Math.min(maximumConcurrentRequests, texts.length) },
    async () => {
      while (nextIndex < texts.length) {
        const index = nextIndex++;
        translated[index] = await translateOne(texts[index].trim(), targetLanguage, apiKey, fetchImpl);
      }
    },
  );
  await Promise.all(workers);
  return translated;
}

module.exports = { TranslationError, targetLanguageCodes, translateTexts };
