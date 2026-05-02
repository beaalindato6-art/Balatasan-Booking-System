'use server';
/**
 * @fileOverview This file implements a Genkit flow for the AI-Powered Content Assistant.
 * It provides a function to generate engaging and descriptive text for room and tour listings
 * based on provided details, assisting administrators in creating appealing content.
 *
 * - adminContentGenerator - A function that generates marketing copy for resort listings.
 * - AdminContentGeneratorInput - The input type for the adminContentGenerator function.
 * - AdminContentGeneratorOutput - The return type for the adminContentGenerator function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

// Input Schema Definition
const AdminContentGeneratorInputSchema = z.object({
  itemType: z.enum(['room', 'tour']).describe('The type of listing, either "room" or "tour".'),
  name: z.string().optional().describe('The name of the room (if itemType is "room").'),
  title: z.string().optional().describe('The title of the tour (if itemType is "tour").'),
  capacity: z.number().optional().describe('The maximum guest capacity for the room.'),
  price: z.number().optional().describe('The price of the room.'),
  pricePerPerson: z.number().optional().describe('The price per person for the tour.'),
  duration: z.string().optional().describe('The duration of the tour (e.g., "4 hours", "full day").'),
  existingDescription: z.string().optional().describe('Any existing descriptive text to elaborate on.'),
  keyFeatures: z.array(z.string()).optional().describe('A list of key features or highlights of the listing.'),
});
export type AdminContentGeneratorInput = z.infer<typeof AdminContentGeneratorInputSchema>;

// Output Schema Definition
const AdminContentGeneratorOutputSchema = z.object({
  generatedText: z.string().describe('The generated engaging and descriptive text for the listing.'),
});
export type AdminContentGeneratorOutput = z.infer<typeof AdminContentGeneratorOutputSchema>;

// Wrapper function to call the flow
export async function adminContentGenerator(input: AdminContentGeneratorInput): Promise<AdminContentGeneratorOutput> {
  return adminContentGeneratorFlow(input);
}

// Genkit Prompt Definition
const adminContentPrompt = ai.definePrompt({
  name: 'adminContentGeneratorPrompt',
  input: {schema: AdminContentGeneratorInputSchema},
  output: {schema: AdminContentGeneratorOutputSchema},
  prompt: `You are an expert marketing copywriter for a luxurious and eco-friendly beach resort named Balatasan Beach Resort. Your task is to generate engaging and descriptive text for either a room listing or a tour package. The goal is to highlight its unique features and attract potential guests.\n\nHere are the details:\n\nItem Type: {{{itemType}}}\n{{#if name}}Room Name: {{{name}}}{{/if}}\n{{#if title}}Tour Title: {{{title}}}{{/if}}\n{{#if capacity}}Capacity: {{{capacity}}} guests{{/if}}\n{{#if price}}Price: {{{price}}}{{/if}}\n{{#if pricePerPerson}}Price per person: {{{pricePerPerson}}}{{/if}}\n{{#if duration}}Duration: {{{duration}}}{{/if}}\n{{#if existingDescription}}Existing Description: {{{existingDescription}}}{{/if}}\n{{#if keyFeatures}}Key Features/Highlights:\n{{#each keyFeatures}} - {{{this}}}\n{{/each}}\n{{/if}}\n\nPlease write a compelling and concise description, focusing on the experience and benefits for the guest. Use an enthusiastic and inviting tone. Ensure the output is formatted as a JSON object with a single field 'generatedText' containing the description.`
});

// Genkit Flow Definition
const adminContentGeneratorFlow = ai.defineFlow(
  {
    name: 'adminContentGeneratorFlow',
    inputSchema: AdminContentGeneratorInputSchema,
    outputSchema: AdminContentGeneratorOutputSchema,
  },
  async input => {
    const {output} = await adminContentPrompt(input);
    if (!output) {
      throw new Error('Failed to generate content: output is undefined.');
    }
    return output;
  }
);
