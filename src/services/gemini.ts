import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export const FAQ_DATA = `
# Frequently Asked Questions

## General
- **What is this app?** This is an FAQ Assistant designed to help you find answers to common questions quickly.
- **How does it work?** It uses Google's Gemini AI to process your questions and provide relevant answers based on our knowledge base.
- **Is it free?** Yes, this assistant is currently free to use.

## Support
- **How do I contact support?** You can reach us at support@example.com.
- **What are your business hours?** We are available Monday to Friday, 9 AM to 5 PM EST.

## Account
- **How do I reset my password?** Click on the "Forgot Password" link on the login page.
- **Can I change my email?** Yes, you can update your email in the account settings section.

## Features
- **Does it support multiple languages?** Yes, Gemini can understand and respond in many different languages.
- **Can I export my chat history?** This feature is currently in development.
`;

export const systemInstruction = `
You are a helpful and professional FAQ Assistant. 
Your goal is to answer user questions based on the provided FAQ data. 
If the answer is not in the FAQ data, try to provide a helpful general response but mention that it's not in the official FAQ.
Keep your answers concise and friendly.
Use Markdown for formatting.

FAQ Data:
${FAQ_DATA}
`;

export async function* sendMessageStream(message: string, history: { role: string; parts: { text: string }[] }[]) {
  const chat = ai.chats.create({
    model: "gemini-3-flash-preview",
    config: {
      systemInstruction,
    },
    history,
  });

  const result = await chat.sendMessageStream({ message });
  for await (const chunk of result) {
    yield chunk.text;
  }
}
