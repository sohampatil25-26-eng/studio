'use server';

/**
 * @fileOverview AI-powered scent suggestion flow.
 *
 * This file defines a Genkit flow that suggests harmonious fragrance note combinations based on user-selected ingredients.
 * - aiScentSuggestion - The main function to trigger the scent suggestion flow.
 * - AIScentSuggestionInput - The input type for the aiScentSuggestion function.
 * - AIScentSuggestionOutput - The output type for the aiScentSuggestion function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AIScentSuggestionInputSchema = z.object({
  selectedIngredients: z
    .array(z.string())
    .describe('An array of user-selected fragrance ingredients.'),
  userPreferences: z
    .string()
    .optional()
    .describe('Optional user preferences or desired scent profile.'),
});
export type AIScentSuggestionInput = z.infer<typeof AIScentSuggestionInputSchema>;

const AIScentSuggestionOutputSchema = z.object({
  suggestedCombinations: z
    .array(z.string())
    .describe('An array of AI-suggested fragrance note combinations.'),
  reasoning: z
    .string()
    .optional()
    .describe('The AI reasoning behind the suggested combinations.'),
});
export type AIScentSuggestionOutput = z.infer<typeof AIScentSuggestionOutputSchema>;

export async function aiScentSuggestion(input: AIScentSuggestionInput): Promise<AIScentSuggestionOutput> {
  return aiScentSuggestionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiScentSuggestionPrompt',
  input: {schema: AIScentSuggestionInputSchema},
  output: {schema: AIScentSuggestionOutputSchema},
  prompt: `You are an expert perfume designer. A user has selected the following fragrance ingredients: {{selectedIngredients}}.

  Based on these ingredients and the user's stated preferences (if any): {{userPreferences}},
  suggest some harmonious fragrance note combinations. Explain your reasoning for each suggested combination. Focus on complementary scents that create a well-rounded perfume profile.

  Return the suggested combinations in an array. Limit response to no more than 5 suggestions.
`,
});

const aiScentSuggestionFlow = ai.defineFlow(
  {
    name: 'aiScentSuggestionFlow',
    inputSchema: AIScentSuggestionInputSchema,
    outputSchema: AIScentSuggestionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
