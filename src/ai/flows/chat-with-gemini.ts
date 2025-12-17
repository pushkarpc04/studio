'use server';
/**
 * @fileOverview Implements the Genkit flow for interacting with the Gemini API to create a chatbot.
 *
 * - chatWithGemini - A function that handles the chat conversation with the Gemini API.
 * - ChatWithGeminiInput - The input type for the chatWithGemini function.
 * - ChatWithGeminiOutput - The return type for the chatWithGemini function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ChatWithGeminiInputSchema = z.object({
  message: z.string().describe('The user message to be sent to the chatbot.'),
  history: z.array(z.object({role: z.string(), parts: z.array(z.string())})).optional(),
});
export type ChatWithGeminiInput = z.infer<typeof ChatWithGeminiInputSchema>;

const ChatWithGeminiOutputSchema = z.object({
  response: z.string().describe('The AI-generated response from the Gemini API.'),
  history: z.array(z.object({role: z.string(), parts: z.array(z.string())})),
});
export type ChatWithGeminiOutput = z.infer<typeof ChatWithGeminiOutputSchema>;

export async function chatWithGemini(input: ChatWithGeminiInput): Promise<ChatWithGeminiOutput> {
  return chatWithGeminiFlow(input);
}

const chatPrompt = ai.definePrompt({
  name: 'chatPrompt',
  input: {schema: ChatWithGeminiInputSchema},
  output: {schema: ChatWithGeminiOutputSchema},
  prompt: `{{#each history}}{{#each this.parts}}{{{this}}}{{/each}}{{/each}}\n{{{message}}}`,
});

const chatWithGeminiFlow = ai.defineFlow(
  {
    name: 'chatWithGeminiFlow',
    inputSchema: ChatWithGeminiInputSchema,
    outputSchema: ChatWithGeminiOutputSchema,
  },
  async input => {
    const {
      message,
      history = [],
    } = input;

    const promptInput = {
      message: message,
      history: history,
    };

    const {
      output,
    } = await chatPrompt(promptInput);

    const aiResponse = output!.response;

    // Update conversation history
    const updatedHistory = [...history];
    updatedHistory.push({role: 'user', parts: [message]});
    updatedHistory.push({role: 'model', parts: [aiResponse]});

    return {
      response: aiResponse,
      history: updatedHistory,
    };
  }
);
