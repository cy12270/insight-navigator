'use server';
/**
 * @fileOverview A Genkit flow for summarizing uploaded documents or specific sections within them.
 *
 * - summarizeUploadedDocument - A function that handles the document summarization process.
 * - SummarizeDocumentInput - The input type for the summarizeUploadedDocument function.
 * - SummarizeDocumentOutput - The return type for the summarizeUploadedDocument function.
 */

import { ai, runPromptWithFallback } from '@/ai/genkit';
import { z } from 'genkit';

const SummarizeDocumentInputSchema = z.object({
  documentContent: z.string().describe('The full content of the document to be summarized.'),
  sectionToSummarize: z
    .string()
    .optional()
    .describe('An optional specific section of the document to summarize. If provided, only this section will be summarized.'),
});
export type SummarizeDocumentInput = z.infer<typeof SummarizeDocumentInputSchema>;

const SummarizeDocumentOutputSchema = z.object({
  summary: z.string().describe('A concise summary of the document or the specified section.'),
});
export type SummarizeDocumentOutput = z.infer<typeof SummarizeDocumentOutputSchema>;

export async function summarizeUploadedDocument(input: SummarizeDocumentInput): Promise<SummarizeDocumentOutput> {
  return summarizeUploadedDocumentFlow(input);
}

const summarizationPrompt = ai.definePrompt({
  name: 'summarizationPrompt',
  input: { schema: SummarizeDocumentInputSchema },
  output: { schema: SummarizeDocumentOutputSchema },
  prompt: `You are an expert summarizer. Your task is to provide a concise summary of the provided text.

{{#if sectionToSummarize}}
Summarize the following section from the document: "{{{sectionToSummarize}}}"
Document content:
{{{documentContent}}}
{{else}}
Summarize the entire document provided below:
{{{documentContent}}}
{{/if}}

Ensure the summary captures the main points and is easy to understand.`,
});

const summarizeUploadedDocumentFlow = ai.defineFlow(
  {
    name: 'summarizeUploadedDocumentFlow',
    inputSchema: SummarizeDocumentInputSchema,
    outputSchema: SummarizeDocumentOutputSchema,
  },
  async (input) => {
    const { output } = await runPromptWithFallback(summarizationPrompt, input);
    return output!;
  },
);
