const { TranslationError, translateTexts } = require("../lib/sarvam-translate");

module.exports = async function handler(request, response) {
  response.setHeader("Cache-Control", "no-store");
  if (request.method !== "POST") {
    response.status(405).json({
      success: false,
      error: { code: "METHOD_NOT_ALLOWED", message: "Method not allowed." },
    });
    return;
  }

  const { texts, targetLanguage } = request.body || {};
  try {
    const translatedTexts = await translateTexts(
      texts,
      targetLanguage,
      process.env.SARVAM_API_KEY,
    );
    response.status(200).json({ success: true, translatedTexts });
  } catch (error) {
    if (!(error instanceof TranslationError)) throw error;
    response.status(error.status).json({
      success: false,
      error: { code: error.code, message: error.message },
    });
  }
};
