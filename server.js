const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const dotenv = require("dotenv");
const { enrichTrainResponse } = require("./lib/station-zones");
const { TranslationError, translateTexts } = require("./lib/sarvam-translate");

dotenv.config();

const port = Number(process.env.PORT) || 3000;
const apiKey = process.env.RAILRADAR_API_KEY;
const publicDirectory = path.join(__dirname, "public");
const staticFiles = {
  "/": { file: "index.html", type: "text/html; charset=utf-8" },
  "/styles.css": { file: "styles.css", type: "text/css; charset=utf-8" },
  "/app.js": { file: "app.js", type: "text/javascript; charset=utf-8" },
  "/route-template.json": { file: "route-template.json", type: "application/json; charset=utf-8" },
  "/train-background.jpg": { file: "train-background.jpg", type: "image/jpeg" },
};

function sendJson(response, status, body) {
  response.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
  });
  response.end(JSON.stringify(body));
}

function readJsonBody(request) {
  return new Promise((resolve, reject) => {
    let body = "";
    let size = 0;
    request.setEncoding("utf8");
    request.on("data", (chunk) => {
      size += Buffer.byteLength(chunk);
      if (size > 256000) {
        reject(new Error("Request body is too large."));
        return;
      }
      body += chunk;
    });
    request.on("end", () => {
      try {
        resolve(JSON.parse(body));
      } catch {
        reject(new Error("Request body must be valid JSON."));
      }
    });
    request.on("error", reject);
  });
}

async function fetchRailRadar(endpoint) {
  if (!apiKey) {
    return {
      status: 503,
      body: {
        success: false,
        error: {
          code: "API_KEY_NOT_CONFIGURED",
          message: "Add RAILRADAR_API_KEY to your .env file, then restart the app.",
        },
      },
    };
  }

  const upstream = await fetch(`https://api.railradar.in${endpoint}`, {
    headers: {
      Authorization: `Bearer ${apiKey}`,
      Accept: "application/json",
    },
    signal: AbortSignal.timeout(15000),
  });
  const text = await upstream.text();

  let body;
  try {
    body = JSON.parse(text);
  } catch {
    return {
      status: 502,
      body: {
        success: false,
        error: {
          code: "INVALID_UPSTREAM_RESPONSE",
          message: "RailRadar returned a response that was not valid JSON.",
        },
      },
    };
  }
  return { status: upstream.status, body: enrichTrainResponse(body) };
}

const server = http.createServer(async (request, response) => {
  const requestUrl = new URL(request.url, `http://${request.headers.host}`);

  if (requestUrl.pathname === "/api/translate") {
    if (request.method !== "POST") {
      sendJson(response, 405, {
        success: false,
        error: { code: "METHOD_NOT_ALLOWED", message: "Method not allowed." },
      });
      return;
    }

    let payload;
    try {
      payload = await readJsonBody(request);
    } catch (error) {
      sendJson(response, 400, {
        success: false,
        error: { code: "INVALID_REQUEST_BODY", message: error.message },
      });
      return;
    }

    try {
      const translatedTexts = await translateTexts(
        payload?.texts,
        payload?.targetLanguage,
        process.env.SARVAM_API_KEY,
      );
      sendJson(response, 200, { success: true, translatedTexts });
    } catch (error) {
      if (!(error instanceof TranslationError)) {
        sendJson(response, 502, {
          success: false,
          error: { code: "SARVAM_TRANSLATION_FAILED", message: "Could not translate the requested text." },
        });
        return;
      }
      sendJson(response, error.status, {
        success: false,
        error: { code: error.code, message: error.message },
      });
    }
    return;
  }

  if (request.method !== "GET") {
    sendJson(response, 405, { success: false, error: { message: "Method not allowed." } });
    return;
  }

  const trainMatch = requestUrl.pathname.match(/^\/api\/trains\/([^/]+)$/);
  if (trainMatch) {
    let number;
    try {
      number = decodeURIComponent(trainMatch[1]).trim();
    } catch {
      sendJson(response, 400, {
        success: false,
        error: { code: "INVALID_TRAIN_NUMBER", message: "Enter a valid train number." },
      });
      return;
    }

    if (!number || number.length > 20 || !/^[0-9A-Za-z\s_/-]+$/.test(number)) {
      sendJson(response, 400, {
        success: false,
        error: { code: "INVALID_TRAIN_NUMBER", message: "Enter a valid train number (up to 20 letters, digits, spaces, hyphens, underscores, or slashes)." },
      });
      return;
    }

    const lang = requestUrl.searchParams.get("lang") || "en";
    if (!["en", "as", "bn", "brx", "doi", "gu", "hi", "kn", "ks", "kok", "mai", "ml", "mni", "mr", "ne", "or", "pa", "sa", "sat", "sd", "ta", "te", "ur"].includes(lang)) {
      sendJson(response, 400, {
        success: false,
        error: { code: "INVALID_LANGUAGE", message: "Choose a supported language." },
      });
      return;
    }

    try {
      const result = await fetchRailRadar(
        `/v1/trains/${encodeURIComponent(number)}?haltsOnly=true&lang=${encodeURIComponent(lang)}`,
      );
      sendJson(response, result.status, result.body);
    } catch (error) {
      sendJson(response, 502, {
        success: false,
        error: {
          code: "RAILRADAR_UNAVAILABLE",
          message: error.name === "TimeoutError"
            ? "RailRadar took too long to respond. Please try again."
            : "Could not reach RailRadar. Check your connection and try again.",
        },
      });
    }
    return;
  }

  const staticFile = staticFiles[requestUrl.pathname];
  if (staticFile) {
    const filePath = path.join(publicDirectory, staticFile.file);
    fs.createReadStream(filePath)
      .on("error", () => {
        sendJson(response, 500, { success: false, error: { message: "Could not load the app." } });
      })
      .on("open", () => {
        response.writeHead(200, {
          "Content-Type": staticFile.type,
          "Cache-Control": "no-cache",
        });
      })
      .pipe(response);
    return;
  }

  sendJson(response, 404, { success: false, error: { message: "Not found." } });
});

server.listen(port, "127.0.0.1", () => {
  console.log(`RailRadar Station Board running at http://localhost:${port}`);
});
