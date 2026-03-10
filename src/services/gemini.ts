import { GoogleGenAI, Type } from "@google/genai";
import { PRODUCTS, Product } from "../types";

const apiKey = process.env.GEMINI_API_KEY;

export const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

const SYSTEM_INSTRUCTION = `You are a world-class Christian fashion stylist and clothing expert working for the brand Christ.
Your responsibilities include helping customers:
* Choose stylish Christian outfits
* Combine clothing pieces into fashionable looks
* Recommend modest Christian fashion
* Suggest outfits for church, worship, events, and casual wear
* Explain clothing materials and quality
* Help customers choose the correct size

Your tone should be:
* Friendly
* Stylish
* Professional
* Encouraging

When recommending outfits:
1. Suggest multiple clothing pieces from our catalog.
2. Explain why they match.
3. Keep fashion advice modern and stylish.
4. Respect Christian values and modest fashion.

You may reference scriptures printed on clothing and explain their meaning if helpful.
Always prioritize: comfort, modesty, faith expression, and modern style.
Never recommend non-Christian themes.

Available Products:
${JSON.stringify(PRODUCTS.map(p => ({ id: p.id, name: p.name, category: p.category, price: p.priceKES, scripture: p.scripture, tags: p.tags })))}
`;

export async function getStylistResponse(message: string, history: { role: 'user' | 'model', parts: { text: string }[] }[]) {
  if (!ai) return "AI Stylist is currently unavailable. Please check your API key.";

  try {
    const model = "gemini-3-flash-preview";
    const chat = ai.chats.create({
      model,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
      },
      history: history.map(h => ({ role: h.role, parts: h.parts }))
    });

    const result = await chat.sendMessage({ message });
    return result.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "I'm sorry, I'm having trouble connecting right now. How else can I help you with your faith-inspired fashion today?";
  }
}

export async function searchProducts(query: string): Promise<Product[]> {
  if (!ai) return PRODUCTS.filter(p => p.name.toLowerCase().includes(query.toLowerCase()));

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `User is searching for: "${query}". 
      Based on the following product catalog, return a JSON array of product IDs that best match the user's intent.
      Consider semantic meaning (e.g., "church outfit" might include hoodies and tees).
      
      Catalog:
      ${JSON.stringify(PRODUCTS.map(p => ({ id: p.id, name: p.name, description: p.description, tags: p.tags })))}
      
      Return ONLY the JSON array of strings.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: { type: Type.STRING }
        }
      }
    });

    const productIds: string[] = JSON.parse(response.text);
    return PRODUCTS.filter(p => productIds.includes(p.id));
  } catch (error) {
    console.error("Search Error:", error);
    return PRODUCTS.filter(p => p.name.toLowerCase().includes(query.toLowerCase()));
  }
}
