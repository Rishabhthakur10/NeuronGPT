import "dotenv/config";

const getGeminiAiResponse = async (message) => {
  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${process.env.GEMINI_API_KEY}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [
            {
              parts: [{ text: message || "Hello Gemini!" }]
            }
          ],
          generationConfig: {
            maxOutputTokens: 200,
            temperature: 0.8
          }
        })
      }
    );

    const data = await response.json();
    console.log("Full Gemini Response:", JSON.stringify(data, null, 2));

    // Extract clean text reply
    const reply =
      data?.candidates?.[0]?.content?.parts?.[0]?.text || "No reply";

    return reply; // ✅ return plain text

  } catch (err) {
    console.error("Error calling Gemini API:", err);
    return "Something went wrong with Gemini API"; // fallback
  }
};

export default getGeminiAiResponse;
