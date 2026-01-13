
import { GoogleGenAI, Type } from '@google/genai';
import type { Itinerary } from '../types';

// IMPORTANT: Do NOT configure an API key in the code.
// The API key is automatically provided by the execution environment.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });

const schema = {
  type: Type.OBJECT,
  properties: {
    tripTitle: {
      type: Type.STRING,
      description: "A creative and engaging title for the trip. e.g. '3-Day Adventure in the Heart of Paris'"
    },
    itinerary: {
      type: Type.ARRAY,
      description: "An array of daily plans for the trip.",
      items: {
        type: Type.OBJECT,
        properties: {
          day: {
            type: Type.NUMBER,
            description: "The day number of the itinerary, starting from 1."
          },
          title: {
            type: Type.STRING,
            description: "A short, catchy title for the day's theme. e.g., 'Art, History, and Romance'"
          },
          activities: {
            type: Type.ARRAY,
            description: "A list of activities planned for the day.",
            items: {
              type: Type.OBJECT,
              properties: {
                time: {
                  type: Type.STRING,
                  description: "The suggested time for the activity in 'HH:MM AM/PM' format."
                },
                description: {
                  type: Type.STRING,
                  description: "A detailed, engaging description of the activity."
                },
                location: {
                  type: Type.STRING,
                  description: "The specific name of the location for the activity. e.g., 'Eiffel Tower'"
                },
                latitude: {
                  type: Type.NUMBER,
                  description: "The geographical latitude of the location."
                },
                longitude: {
                  type: Type.NUMBER,
                  description: "The geographical longitude of the location."
                },
              },
              required: ['time', 'description', 'location', 'latitude', 'longitude'],
            },
          },
        },
        required: ['day', 'title', 'activities'],
      },
    },
  },
  required: ['tripTitle', 'itinerary'],
};

export const generateItinerary = async (prompt: string): Promise<Itinerary> => {
  try {
    const model = 'gemini-2.5-flash';
    const fullPrompt = `Create a detailed travel itinerary for the following trip: "${prompt}". For each activity, provide a time (e.g., "9:00 AM"), a brief description, a specific location name, and the precise latitude and longitude for that location. Ensure the locations are real and the coordinates are accurate.`;

    const response = await ai.models.generateContent({
      model: model,
      contents: fullPrompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: schema,
      },
    });

    const jsonText = response.text.trim();
    const data = JSON.parse(jsonText);

    // Basic validation
    if (!data.tripTitle || !Array.isArray(data.itinerary)) {
      throw new Error("Invalid itinerary format received from API.");
    }

    return data as Itinerary;
  } catch (error) {
    console.error("Error generating itinerary:", error);
    throw new Error("Failed to generate travel plan. The model may be unable to find information for the requested location. Please try a different query.");
  }
};
