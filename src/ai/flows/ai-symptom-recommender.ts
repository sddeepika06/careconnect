'use server';
/**
 * @fileOverview An AI chatbot flow that provides preliminary health recommendations or initial assessments based on user-described symptoms.
 *
 * - aiSymptomRecommender - A function that handles the symptom recommendation process.
 * - AISymptomRecommenderInput - The input type for the aiSymptomRecommender function.
 * - AISymptomRecommenderOutput - The return type for the aiSymptomRecommender function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AISymptomRecommenderInputSchema = z.object({
  symptoms: z.string().describe('A description of the user\'s symptoms.'),
});
export type AISymptomRecommenderInput = z.infer<
  typeof AISymptomRecommenderInputSchema
>;

const AISymptomRecommenderOutputSchema = z.object({
  assessment: z
    .string()
    .describe(
      'A preliminary assessment of the symptoms, based on common health knowledge. This is NOT a medical diagnosis.'
    ),
  recommendations: z
    .array(z.string())
    .describe(
      'A list of general health recommendations or next steps, such as consulting a doctor or seeking emergency care.'
    ),
  disclaimer: z
    .string()
    .describe(
      'A clear disclaimer stating that the assessment is not medical advice and professional medical consultation is necessary.'
    ),
});
export type AISymptomRecommenderOutput = z.infer<
  typeof AISymptomRecommenderOutputSchema
>;

const aiSymptomRecommenderPrompt = ai.definePrompt({
  name: 'aiSymptomRecommenderPrompt',
  input: {schema: AISymptomRecommenderInputSchema},
  output: {schema: AISymptomRecommenderOutputSchema},
  config: {
    safetySettings: [
      {
        category: 'HARM_CATEGORY_DANGEROUS_CONTENT',
        threshold: 'BLOCK_ONLY_HIGH',
      },
      {
        category: 'HARM_CATEGORY_MEDICAL',
        threshold: 'BLOCK_ONLY_HIGH',
      },
    ],
  },
  prompt: `You are an AI chatbot designed to provide preliminary health recommendations and assessments based on user-described symptoms. Your purpose is to offer helpful information, but it is crucial to state clearly that this is not medical advice and users should always consult a qualified healthcare professional for diagnosis and treatment.

Based on the following symptoms, provide a preliminary assessment and general recommendations. Also, include a prominent disclaimer.

Symptoms: {{{symptoms}}}`,
});

const aiSymptomRecommenderFlow = ai.defineFlow(
  {
    name: 'aiSymptomRecommenderFlow',
    inputSchema: AISymptomRecommenderInputSchema,
    outputSchema: AISymptomRecommenderOutputSchema,
  },
  async input => {
    const {output} = await aiSymptomRecommenderPrompt(input);
    return output!;
  }
);

export async function aiSymptomRecommender(
  input: AISymptomRecommenderInput
): Promise<AISymptomRecommenderOutput> {
  return aiSymptomRecommenderFlow(input);
}
