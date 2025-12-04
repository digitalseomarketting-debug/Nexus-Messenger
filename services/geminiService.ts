import { GoogleGenAI, Chat } from "@google/genai";

let chatSession: Chat | null = null;
let genAI: GoogleGenAI | null = null;

export const initializeGemini = () => {
  if (process.env.API_KEY) {
    genAI = new GoogleGenAI({ apiKey: process.env.API_KEY });
  } else {
    console.warn("API_KEY not found in environment variables. Gemini features will be disabled.");
  }
};

export const getGeminiResponseStream = async (message: string, history: { role: 'user' | 'model', parts: [{ text: string }] }[] = []) => {
  if (!genAI) {
      // Fallback if no API key
      return {
          async *[Symbol.asyncIterator]() {
              yield { text: "I'm sorry, I cannot respond right now because the API Key is missing." };
          }
      }
  }

  try {
    // Re-create chat to keep it stateless for this simple demo, or maintain state if desired.
    // Ideally, history should be passed to keep context.
    // We map our internal message history to Gemini's format if we were doing this for real.
    // For now, we'll start a fresh chat or use a singleton if we wanted stateful within the session.
    
    if (!chatSession) {
        chatSession = genAI.chats.create({
            model: 'gemini-2.5-flash',
            config: {
                systemInstruction: "You are a helpful, intelligent assistant inside a messaging app called Nexus. Keep your answers concise and conversational, like a text message."
            }
        });
    }

    const result = await chatSession.sendMessageStream({ message });
    return result;

  } catch (error) {
    console.error("Gemini API Error:", error);
     return {
          async *[Symbol.asyncIterator]() {
              yield { text: "Connection error with Gemini service." };
          }
      }
  }
};
