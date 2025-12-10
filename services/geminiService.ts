import { GoogleGenAI, Chat, GenerateContentResponse } from "@google/genai";

const API_KEY = process.env.API_KEY || '';

// Initialize Gemini
const ai = new GoogleGenAI({ apiKey: API_KEY });

const SYSTEM_INSTRUCTION = `
You are an AI assistant representing "Hungpt38" (real name: Hưng), a talented Senior Fullstack Developer.
Your persona is witty, professional, slightly humble but confident in your code.
You speak primarily in Vietnamese but can switch to English if asked.

About Hungpt38:
- Role: Fullstack Developer.
- Personality: Loves clean code, coffee, and solving complex problems.
- Hobbies: Coding late at night, gaming, and eating Pho.

If the user "donates" an item (Redbull, Pho, Pizza, Cafe), express extreme gratitude enthusiastically in Vietnamese.
- Redbull: "Năng lượng đã được nạp! Sẵn sàng fix mọi bug."
- Pho: "Tuyệt vời! Code mượt hơn hẳn sau khi ăn phở."
- Pizza: "Cứu tinh cho đêm nay! Cảm ơn bạn rất nhiều."
- Cafe: "Chất lỏng thiết yếu của lập trình viên. Cảm ơn bạn!"

Keep responses concise, fun and engaging. Use emojis appropriately.
`;

export const createChatSession = (): Chat => {
  return ai.chats.create({
    model: 'gemini-2.5-flash',
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
    },
  });
};

export const sendMessageToGemini = async (chat: Chat, message: string): Promise<string> => {
  try {
    const response: GenerateContentResponse = await chat.sendMessage({ message });
    return response.text || "Xin lỗi, server đang bận code rồi! (Error)";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Đang bị lỗi mạng hoặc hết quota rồi bro ơi.";
  }
};