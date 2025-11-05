
import { GoogleGenAI, Type } from "@google/genai";

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable is not set");
}

export const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateImage = async (prompt: string): Promise<string> => {
    try {
        const response = await ai.models.generateImages({
            model: 'imagen-4.0-generate-001',
            prompt: prompt,
            config: {
                numberOfImages: 1,
                outputMimeType: 'image/jpeg',
                aspectRatio: '1:1',
            },
        });

        if (response.generatedImages && response.generatedImages.length > 0) {
            const base64ImageBytes = response.generatedImages[0].image.imageBytes;
            return `data:image/jpeg;base64,${base64ImageBytes}`;
        }
        throw new Error("No image was generated.");

    } catch (error) {
        console.error("Error generating image:", error);
        throw new Error("Failed to generate image. Please check the prompt or API key.");
    }
};

export const generateCampaignContent = async (prompt: string): Promise<{ subject: string; body: string; imagePrompt: string; }> => {
    try {
        const fullPrompt = `Based on the following user request, generate a complete email marketing campaign. The campaign needs a short, catchy subject line, compelling email body copy (using markdown for formatting), and a descriptive, artistic prompt for an image generator to create a relevant visual.
        
User Request: "${prompt}"

Respond with a JSON object that strictly follows this schema. Do not add any other text or formatting outside of the JSON object.`;

        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: fullPrompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                        subject: {
                            type: Type.STRING,
                            description: 'A short, catchy subject line for the email.'
                        },
                        body: {
                            type: Type.STRING,
                            description: 'The body of the email, formatted using Markdown.'
                        },
                        imagePrompt: {
                            type: Type.STRING,
                            description: 'A descriptive prompt for an image generator to create a visual for the campaign.'
                        }
                    },
                    required: ["subject", "body", "imagePrompt"],
                },
            },
        });

        const jsonText = response.text.trim();
        return JSON.parse(jsonText);
    } catch (error) {
        console.error("Error generating campaign content:", error);
        throw new Error("Failed to generate campaign content. The model might have returned an invalid format.");
    }
};
