'use server';
/**
 * @fileOverview AI-powered beautician tip generator.
 *
 * This file defines a Genkit flow that generates personalized beautician tips based on user input.
 * It includes the `generateBeauticianTip` function, the `BeauticianTipInput` input type, and the `BeauticianTipOutput` output type.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const BeauticianTipInputSchema = z.object({
  skinType: z
    .string()
    .describe("The user's skin type (e.g., oily, dry, combination, sensitive)."),
  beautyGoal: z
    .string()
    .describe("The user's primary beauty goal (e.g., anti-aging, acne treatment, hydration)."),
  ageRange: z
    .string()
    .describe("The user's age range (e.g., 18-25, 26-35, 36-45, 46+)."),
});
export type BeauticianTipInput = z.infer<typeof BeauticianTipInputSchema>;

const BeauticianTipOutputSchema = z.object({
  tip: z.string().describe('A personalized beautician tip based on the user input.'),
});
export type BeauticianTipOutput = z.infer<typeof BeauticianTipOutputSchema>;

export async function generateBeauticianTip(input: BeauticianTipInput): Promise<BeauticianTipOutput> {
  return generateBeauticianTipFlow(input);
}

const beauticianTipPrompt = ai.definePrompt({
  name: 'beauticianTipPrompt',
  input: {schema: BeauticianTipInputSchema},
  output: {schema: BeauticianTipOutputSchema},
  prompt: `You are a professional beautician providing personalized beauty tips.

  Based on the user's skin type, beauty goal, and age range, provide a concise and actionable beauty tip.

  Skin Type: {{{skinType}}}
  Beauty Goal: {{{beautyGoal}}}
  Age Range: {{{ageRange}}}

  Tip:`,
});

const generateBeauticianTipFlow = ai.defineFlow(
  {
    name: 'generateBeauticianTipFlow',
    inputSchema: BeauticianTipInputSchema,
    outputSchema: BeauticianTipOutputSchema,
  },
  async input => {
    const {output} = await beauticianTipPrompt(input);
    return output!;
  }
);
