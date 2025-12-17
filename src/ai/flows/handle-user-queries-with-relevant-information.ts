'use server';
/**
 * @fileOverview Handles user queries and incorporates relevant information into the prompt.
 *
 * - handleUserQueryWithRelevantInformation - A function that processes user queries.
 * - HandleUserQueryWithRelevantInformationInput - The input type for the handleUserQueryWithRelevantInformation function.
 * - HandleUserQueryWithRelevantInformationOutput - The return type for the handleUserQueryWithRelevantInformation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const HandleUserQueryWithRelevantInformationInputSchema = z.object({
  query: z.string().describe('The user query.'),
  chatHistory: z.array(z.object({ // added chatHistory for context
    role: z.enum(['user', 'assistant']), // enforcing user or assistant role
    content: z.string()
  })).optional().describe('The chat history of the user.'),
});

export type HandleUserQueryWithRelevantInformationInput = z.infer<typeof HandleUserQueryWithRelevantInformationInputSchema>;

const HandleUserQueryWithRelevantInformationOutputSchema = z.object({
  response: z.string().describe('The AI response to the user query.'),
});

export type HandleUserQueryWithRelevantInformationOutput = z.infer<typeof HandleUserQueryWithRelevantInformationOutputSchema>;

export async function handleUserQueryWithRelevantInformation(input: HandleUserQueryWithRelevantInformationInput): Promise<HandleUserQueryWithRelevantInformationOutput> {
  return handleUserQueryWithRelevantInformationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'handleUserQueryWithRelevantInformationPrompt',
  input: {schema: HandleUserQueryWithRelevantInformationInputSchema},
  output: {schema: HandleUserQueryWithRelevantInformationOutputSchema},
  prompt: `You are a helpful chatbot assistant. Answer the user query to the best of your ability. Use the chat history if necessary to provide a relevant answer.\n\n{% if chatHistory %}
Chat History:\n{% each chatHistory %}
{{this.role}}: {{this.content}}\n{% endeach %}
{% endif %}
\nUser Query: {{{query}}}`,
});

const handleUserQueryWithRelevantInformationFlow = ai.defineFlow(
  {
    name: 'handleUserQueryWithRelevantInformationFlow',
    inputSchema: HandleUserQueryWithRelevantInformationInputSchema,
    outputSchema: HandleUserQueryWithRelevantInformationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
