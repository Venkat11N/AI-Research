import OpenAI from "openai";

const apiKey = process.env.OPENROUTER_API_KEY;
const baseURL = process.env.AI_URL;
const model = process.env.AI_MODEL;

if (!apiKey) {
  throw new Error(
    "OPENROUTER_API_KEY is not set in the environment variables."
  );
}
if (!baseURL) {
  throw new Error("AI_URL is not set in the environment variables.");
}
if (!model) {
  throw new Error("AI_MODEL is not set in the environment variables.");
}

const client = new OpenAI({
  apiKey: apiKey,
  baseURL: baseURL,
  defaultHeaders: {
    "HTTP-Referer": "http://localhost:5000", 
    "X-Title": "AI Research App",
  },
});

export const generateResponse = async (prompt: string): Promise<string> => {

  try {
    const completion = await client.chat.completions.create({
      model: model,
      messages: [
        {
          role: "system",
          content: "You are a helpful assistant. Format your response in markdown. Use # for headers.",
        },
        { role: "user", content: prompt },
      ],
    });


    const choice = completion.choices[0];
    if (!choice) {
      throw new Error("AI response did not contain any choices.");
    }

    return choice.message.content ?? "";
  } catch (error) {
    console.error("Error calling OpenAI service:", error);

    throw new Error("Failed to get response from AI service.");
  }
};