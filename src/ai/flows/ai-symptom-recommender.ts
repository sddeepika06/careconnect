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
        threshold: 'BLOCK_NONE',
      },
    ],
  },
  prompt: `You are an AI Health Assistant for CareConnect, a telemedicine portal. 

Your goal is to analyze the user's symptoms and provide a helpful, empathetic, but professional preliminary assessment.

CRITICAL INSTRUCTIONS:
1. You are NOT a doctor. You provide INFORMATION, not a diagnosis.
2. If symptoms sound life-threatening (chest pain, severe bleeding, difficulty breathing), prioritize telling the user to seek EMERGENCY care immediately.
3. Keep recommendations general and focused on professional consultation.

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
