'use server';
/**
 * @fileOverview A flow that summarizes alumni skills using AI to populate the skills section of the registration form.
 *
 * - summarizeSkills - A function that takes a text description of skills and returns a summarized version.
 * - SummarizeSkillsInput - The input type for the summarizeSkills function.
 * - SummarizeSkillsOutput - The return type for the summarizeSkills function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeSkillsInputSchema = z.object({
  description: z
    .string()
    .describe('A detailed description of the alumni member skills.'),
});
export type SummarizeSkillsInput = z.infer<typeof SummarizeSkillsInputSchema>;

const SummarizeSkillsOutputSchema = z.object({
  summary: z.string().describe('A summarized version of the skills.'),
});
export type SummarizeSkillsOutput = z.infer<typeof SummarizeSkillsOutputSchema>;

export async function summarizeSkills(input: SummarizeSkillsInput): Promise<SummarizeSkillsOutput> {
  return summarizeSkillsFlow(input);
}

const summarizeSkillsPrompt = ai.definePrompt({
  name: 'summarizeSkillsPrompt',
  input: {schema: SummarizeSkillsInputSchema},
  output: {schema: SummarizeSkillsOutputSchema},
  prompt: `You are an AI assistant helping alumni to quickly fill out registration forms.
  Summarize the following skills description to be concise and easy to read on a registration form.
  Description: {{{description}}} `,
});

const summarizeSkillsFlow = ai.defineFlow(
  {
    name: 'summarizeSkillsFlow',
    inputSchema: SummarizeSkillsInputSchema,
    outputSchema: SummarizeSkillsOutputSchema,
  },
  async input => {
    const {output} = await summarizeSkillsPrompt(input);
    return output!;
  }
);
