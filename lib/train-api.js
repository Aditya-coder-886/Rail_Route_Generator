const { enrichTrainResponse } = require("./station-zones");

const supportedLanguages = new Set([
  "en", "as", "bn", "brx", "doi", "gu", "hi", "kn", "ks", "kok", "mai", "ml",
  "mni", "mr", "ne", "or", "pa", "sa", "sat", "sd", "ta", "te", "ur",
]);

function response(status, body) {
  return { status, body };
}

async function getTrainResponse(trainNumber, language, apiKey) {
  const number = typeof trainNumber === "string" ? trainNumber.trim() : "";
  if (!number || number.length > 20 || !/^[0-9A-Za-z\s_/-]+$/.test(number)) {
    return response(400, {
      success: false,
      error: {
        code: "INVALID_TRAIN_NUMBER",
        message: "Enter a valid train number (up to 20 letters, digits, spaces, hyphens, underscores, or slashes).",
      },
    });
  }

  const lang = language === undefined || language === null || language === "" ? "en" : language;
  if (typeof lang !== "string" || !supportedLanguages.has(lang)) {
    return response(400, {
      success: false,
      error: { code: "INVALID_LANGUAGE", message: "Choose a supported language." },
    });
  }

  if (!apiKey) {
    return response(503, {
      success: false,
      error: {
        code: "API_KEY_NOT_CONFIGURED",
        message: "Set RAILRADAR_API_KEY in the environment, then restart or redeploy the app.",
      },
    });
  }

  try {
    const upstream = await fetch(
      `https://api.railradar.in/v1/trains/${encodeURIComponent(number)}?haltsOnly=true&lang=${encodeURIComponent(lang)}`,
      {
        headers: {
          Authorization: `Bearer ${apiKey}`,
          Accept: "application/json",
        },
        signal: AbortSignal.timeout(15000),
      },
    );
    const text = await upstream.text();

    let body;
    try {
      body = JSON.parse(text);
    } catch {
      return response(502, {
        success: false,
        error: {
          code: "INVALID_UPSTREAM_RESPONSE",
          message: "RailRadar returned a response that was not valid JSON.",
        },
      });
    }
    return response(upstream.status, enrichTrainResponse(body));
  } catch (error) {
    return response(502, {
      success: false,
      error: {
        code: "RAILRADAR_UNAVAILABLE",
        message: error.name === "TimeoutError"
          ? "RailRadar took too long to respond. Please try again."
          : "Could not reach RailRadar. Check your connection and try again.",
      },
    });
  }
}

module.exports = { getTrainResponse };
