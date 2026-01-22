import { GoogleGenerativeAI } from '@google/generative-ai';
import prisma from './prisma';

const apiKey = process.env.GEMINI_API_KEY || '';
const genAI = new GoogleGenerativeAI(apiKey);

export async function getSystemPrompt() {
    const setting = await prisma.systemSetting.findUnique({
        where: { key: 'GEMINI_SYSTEM_PROMPT' },
    });
    return setting?.value || 'You are a helpful assistant for a Car Wash service. You help customers book appointments.';
}

export async function chatWithGemini(userMessage: string) {
    const model = genAI.getGenerativeModel({ model: 'gemini-pro' });
    const systemPrompt = await getSystemPrompt();

    // Gemini Pro (as of early versions) uses "system instructions" or just context in the prompt.
    // We will prepend the system prompt.

    const chat = model.startChat({
        history: [
            {
                role: "user",
                parts: [{ text: `System Instruction: ${systemPrompt}` }],
            },
            {
                role: "model",
                parts: [{ text: "Understood. I am ready to assist your customers." }],
            }
        ],
    });

    const result = await chat.sendMessage(userMessage);
    const response = result.response;
    return response.text();
}
