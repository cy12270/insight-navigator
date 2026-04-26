'use server';
/**
 * @fileOverview A Genkit flow for answering questions based on provided document content using RAG.
 *
 * - askDocumentQAndA - A function that handles the Q&A process.
 * - AskDocumentQAndAInput - The input type for the askDocumentQAndA function.
 * - AskDocumentQAndAOutput - The return type for the askDocumentQAndA function.
 */

import {ai, runPromptWithFallback} from '@/ai/genkit';
import {z} from 'genkit';

const AskDocumentQAndAInputSchema = z.object({
  question: z.string().describe('The user\'s question about the documents.'),
  documentContent: z.string().describe('The relevant content from the user\'s uploaded documents.'),
});
export type AskDocumentQAndAInput = z.infer<typeof AskDocumentQAndAInputSchema>;

const AskDocumentQAndAOutputSchema = z.object({
  answer: z.string().describe('The AI-generated answer based on the provided document content.'),
});
export type AskDocumentQAndAOutput = z.infer<typeof AskDocumentQAndAOutputSchema>;

const prompt = ai.definePrompt({
  name: 'askDocumentQAndAPrompt',
  input: {schema: AskDocumentQAndAInputSchema},
  output: {schema: AskDocumentQAndAOutputSchema},
  prompt: `You are an AI assistant designed to answer questions based solely on the provided document content.
If you cannot find the answer within the document content, state that you don't have enough information. Do not make up answers.

Document Content:
{{{documentContent}}}

Question:
{{{question}}}

Please provide a concise answer.`,
});

const askDocumentQAndAFlow = ai.defineFlow(
  {
    name: 'askDocumentQAndAFlow',
    inputSchema: AskDocumentQAndAInputSchema,
    outputSchema: AskDocumentQAndAOutputSchema,
  },
  async (input) => {
    const {output} = await runPromptWithFallback(prompt, input);
    return output!;
  }
);

export async function askDocumentQAndA(input: AskDocumentQAndAInput): Promise<AskDocumentQAndAOutput> {
  return askDocumentQAndAFlow(input);
}
