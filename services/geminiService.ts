
import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

export const getSpiritualTip = async (): Promise<string> => {
    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: 'Provide a short, uplifting Islamic spiritual reminder or quote for the day. Keep it under 50 words and start directly with the tip.',
        });
        return response.text;
    } catch (error) {
        console.error("Error fetching spiritual tip from Gemini:", error);
        return "The greatest jihad is to battle your own soul, to fight the evil within yourself. - Prophet Muhammad (peace be upon him)";
    }
};
