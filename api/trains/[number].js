const { getTrainResponse } = require("../../lib/train-api");

module.exports = async function handler(request, response) {
  if (request.method !== "GET") {
    response.setHeader("Cache-Control", "no-store");
    response.status(405).json({
      success: false,
      error: { message: "Method not allowed." },
    });
    return;
  }

  const result = await getTrainResponse(
    request.query.number,
    request.query.lang,
    process.env.RAILRADAR_API_KEY,
  );
  response.setHeader("Cache-Control", "no-store");
  response.status(result.status).json(result.body);
};
