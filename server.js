const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const dotenv = require("dotenv");
const { getTrainResponse } = require("./lib/train-api");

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

const server = http.createServer(async (request, response) => {
  const requestUrl = new URL(request.url, `http://${request.headers.host}`);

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

    const lang = requestUrl.searchParams.get("lang") || "en";
    const result = await getTrainResponse(number, lang, apiKey);
    sendJson(response, result.status, result.body);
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
