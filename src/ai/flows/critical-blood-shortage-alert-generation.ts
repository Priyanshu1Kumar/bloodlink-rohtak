'use server';
/**
 * @fileOverview A Genkit flow for generating urgent blood shortage alert messages.
 *
 * - generateCriticalBloodShortageAlert - A function that generates a personalized alert message for a critical blood shortage.
 * - CriticalBloodShortageAlertInput - The input type for the generateCriticalBloodShortageAlert function.
 * - CriticalBloodShortageAlertOutput - The return type for the generateCriticalBloodShortageAlert function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

// Input Schema
const CriticalBloodShortageAlertInputSchema = z.object({
  donorName: z.string().describe('The name of the eligible donor.'),
  bloodType: z.string().describe('The blood type currently in critical shortage.'),
  urgencyLevel: z.string().describe('The urgency level of the shortage (e.g., "critical", "urgent", "immediate").'),
  bloodBankName: z.string().describe('The name of the blood bank requesting the donation.'),
  callToAction: z.string().describe('A clear call to action for the donor (e.g., "Please donate now", "Schedule an appointment today").')
});
export type CriticalBloodShortageAlertInput = z.infer<typeof CriticalBloodShortageAlertInputSchema>;

// Output Schema
const CriticalBloodShortageAlertOutputSchema = z.object({
  alertMessage: z.string().describe('The generated urgent and personalized alert message.')
});
export type CriticalBloodShortageAlertOutput = z.infer<typeof CriticalBloodShortageAlertOutputSchema>;

// Prompt definition
const criticalBloodShortageAlertPrompt = ai.definePrompt({
  name: 'criticalBloodShortageAlertPrompt',
  input: {schema: CriticalBloodShortageAlertInputSchema},
  output: {schema: CriticalBloodShortageAlertOutputSchema},
  prompt: `You are an AI assistant for BloodLink, a blood donation management system. Your task is to generate a concise, urgent, and personalized alert message to an eligible donor about a critical blood shortage.

Focus on urgency, clarity, and the specific need. The message should encourage immediate action.

Here is the information:
Donor Name: {{{donorName}}}
Blood Type Needed: {{{bloodType}}}
Urgency Level: {{{urgencyLevel}}}
Blood Bank: {{{bloodBankName}}}
Call to Action: {{{callToAction}}}

Generate the alert message:
`
});

// Flow definition
const criticalBloodShortageAlertFlow = ai.defineFlow(
  {
    name: 'criticalBloodShortageAlertFlow',
    inputSchema: CriticalBloodShortageAlertInputSchema,
    outputSchema: CriticalBloodShortageAlertOutputSchema
  },
  async (input) => {
    const {output} = await criticalBloodShortageAlertPrompt(input);
    return output!;
  }
);

// Wrapper function
export async function generateCriticalBloodShortageAlert(
  input: CriticalBloodShortageAlertInput
): Promise<CriticalBloodShortageAlertOutput> {
  return criticalBloodShortageAlertFlow(input);
}
