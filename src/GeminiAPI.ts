import { GoogleGenerativeAI } from '@google/generative-ai';

// Initialize the API with the key from env
const apiKey = process.env.EXPO_PUBLIC_GEMINI_API_KEY || '';
const genAI = new GoogleGenerativeAI(apiKey);

export const solveMathProblemFromImage = async (base64Image: string, mimeType: string = 'image/jpeg') => {
  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-flash-latest' });
    
    const prompt = "You are a smart calculator assistant. Solve the math or pseudo-math problem shown in this image. Provide the final answer clearly, and then give a brief, easy-to-understand step-by-step explanation. DO NOT use LaTeX, markdown math, or symbols like $$ or **. Use completely plain text without formatting characters. Use standard characters like * or x for multiplication, and plain text headings like 'Final Answer:'";
    
    const imageParts = [
      {
        inlineData: {
          data: base64Image,
          mimeType
        }
      }
    ];

    const result = await model.generateContent([prompt, ...imageParts]);
    const response = await result.response;
    return response.text();
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("Failed to process the image. Please try again.");
  }
};
