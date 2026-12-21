
require("dotenv").config();

const { GoogleGenAI } = require("@google/genai");

async function testGemini() {
    try {
        const ai = new GoogleGenAI({
            apiKey: process.env.GEMINI_API_KEY,
        });

        const response = await ai.models.generateContent({
            model: process.env.GEMINI_MODEL,
            contents: "Reply with exactly: Gemini connection successful.",
        });

        console.log("Gemini response:", response.text);
    } catch (error) {
        console.error("Gemini API test failed:", error.message);
    }
}

testGemini();
