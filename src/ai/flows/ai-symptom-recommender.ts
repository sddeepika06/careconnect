'use server';
/**
 * @fileOverview An AI chatbot flow that provides health assessments and recommends real hospitals in Coimbatore.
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
      'A preliminary assessment of the symptoms, based on common health knowledge.'
    ),
  recommendations: z
    .array(z.string())
    .describe(
      'A list of general health recommendations or next steps.'
    ),
  suggestedHospitals: z
    .array(z.object({
      name: z.string(),
      location: z.string(),
      specialty: z.string().optional(),
    }))
    .optional()
    .describe('Real hospitals in Coimbatore that match the user\'s needs.'),
  disclaimer: z
    .string()
    .describe(
      'A clear medical disclaimer.'
    ),
});
export type AISymptomRecommenderOutput = z.infer<
  typeof AISymptomRecommenderOutputSchema
>;

// Defining a tool to allow the AI to "search" our local hospital data
const getHospitalDirectory = ai.defineTool(
  {
    name: 'getHospitalDirectory',
    description: 'Returns a list of real hospitals and their specialties in Coimbatore, India.',
    inputSchema: z.void(),
    outputSchema: z.array(z.object({
      id: z.string(),
      name: z.string(),
      location: z.string(),
      services: z.array(z.string()),
    })),
  },
  async () => {
    // This matches the data in our frontend directory
    return [
      {
        id: "kg-hospital",
        name: "KG Hospital & Post Graduate Medical Institute",
        location: "Government Arts College Road, Coimbatore",
        services: ["Cardiology", "Emergency", "Neurology", "Gastroenterology"]
      },
      {
        id: "kmch",
        name: "Kovai Medical Center and Hospital (KMCH)",
        location: "Avinashi Road, Coimbatore",
        services: ["Oncology", "Organ Transplant", "Emergency", "Radiology"]
      },
      {
        id: "psg-hospitals",
        name: "PSG Hospitals",
        location: "Avinashi Road, Peelamedu, Coimbatore",
        services: ["General Medicine", "Pediatrics", "Surgery", "Research"]
      },
      {
        id: "sri-ramakrishna",
        name: "Sri Ramakrishna Hospital",
        location: "Sarojini Naidu Road, Siddhapudur, Coimbatore",
        services: ["Wellness", "Diagnostics", "Maternity", "Critical Care"]
      }
    ];
  }
);

const aiSymptomRecommenderPrompt = ai.definePrompt({
  name: 'aiSymptomRecommenderPrompt',
  input: {schema: AISymptomRecommenderInputSchema},
  output: {schema: AISymptomRecommenderOutputSchema},
  tools: [getHospitalDirectory],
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
  prompt: `You are the CareConnect AI Assistant for the Coimbatore region. 

Your goal is to analyze the user's symptoms and provide a helpful preliminary assessment. 

CRITICAL:
1. You are NOT a doctor. Provide INFORMATION, not a diagnosis.
2. If symptoms are severe, tell them to visit an EMERGENCY room immediately.
3. USE THE getHospitalDirectory TOOL to find real hospitals in Coimbatore that have the specialty needed for the user's symptoms.
4. Suggest specific hospitals from the directory in the suggestedHospitals output field if appropriate.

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
