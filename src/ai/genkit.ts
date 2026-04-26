import {genkit} from 'genkit';
import {googleAI, vertexAI} from '@genkit-ai/google-genai';
import type {ExecutablePrompt, PromptGenerateOptions} from '@genkit-ai/ai';
import type {z} from 'genkit';

export const ai = genkit({
  plugins: [
    googleAI({
      apiKey: process.env.GEMINI_API_KEY ?? process.env.GOOGLE_API_KEY,
    }),
    ...(process.env.VERTEX_EXPRESS_API_KEY
      ? [vertexAI({apiKey: process.env.VERTEX_EXPRESS_API_KEY})]
      : [vertexAI()]),
  ],
  model: 'googleai/gemini-2.5-flash',
});

const PRIMARY_MODEL = 'googleai/gemini-2.5-flash' as const;
const FALLBACK_MODEL = 'vertexai/gemini-2.5-flash' as const;

export async function runPromptWithFallback<
  I,
  O extends z.ZodTypeAny = z.ZodTypeAny,
  CustomOptions extends z.ZodTypeAny = z.ZodTypeAny,
>(
  executablePrompt: ExecutablePrompt<I, O, CustomOptions>,
  input: I,
  opts?: PromptGenerateOptions<O, CustomOptions>
) {
  try {
    return await executablePrompt(input, {
      ...opts,
      model: opts?.model ?? PRIMARY_MODEL,
    });
  } catch (err) {
    return await executablePrompt(input, {
      ...opts,
      model: FALLBACK_MODEL,
    });
  }
}
