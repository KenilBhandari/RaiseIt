import Groq from "groq-sdk";
import dotenv from 'dotenv'

dotenv.config({debug: true});


const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY
});

export async function summarize(text: string) {
  console.log("summarixingggggggggggggggggggggggggggggg");
  
  const response = await groq.chat.completions.create({
    messages: [
      {
        role: "user",
        content: `Summarize this news in 100 words: ${text}`
      }
    ],
    model: "groq/compound-mini",
    temperature: 0.4
  });

  return response.choices?.[0]?.message?.content ?? "";
}