import { config } from 'dotenv';
config({ path: '.env.local' });
config();

import '@/ai/flows/summarize-uploaded-document.ts';
import '@/ai/flows/ask-document-q-and-a.ts';