
import { GoogleGenAI, Modality, GenerateContentResponse, Part } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const getPrompt = (hasProductImage: boolean, productPrompt?: string): string => {
  const productSource = hasProductImage
    ? "provided in the second image"
    : `described as: "${productPrompt}"`;

  return `You are an expert advertisement designer specializing in photorealistic product placement. Your task is to replace the main product in the first image (the sample ad) with a new product.
1.  **Analyze Sample Ad**: Deeply analyze the first image (the sample ad) to understand its lighting, shadows, perspective, color grading, and overall style.
2.  **Product Removal**: Identify and cleanly remove the main product from the sample ad. You must seamlessly inpaint the background where the product was, making the removal undetectable.
3.  **Place New Product**: Place the new product, which is ${productSource}, into the cleared space. The placement should be natural and occupy a similar position and scale as the original product.
4.  **Integration**: This is the most critical step. The new product must be perfectly integrated into the scene.
    -   **Lighting & Shadows**: The new product's lighting direction, brightness, and color temperature must perfectly match the sample ad's environment. It must cast realistic contact shadows and projections consistent with the scene's light sources.
    -   **Reflections**: If the environment is reflective, the new product should have accurate reflections.
    -   **Perspective & Depth of Field**: The new product must align with the scene's perspective and have a depth of field that matches the original image's focus.
    -   **Edge Blending**: Ensure the edges of the new product are smoothly blended with the background, avoiding any harsh or "pasted on" look.
5.  **Final Output**: The final output image must have the exact same dimensions and aspect ratio as the original sample ad. Do not add any new text, logos, or elements. Do not change the existing layout, fonts, or colors. The only change should be the seamlessly replaced main product.
`;
};

export const generateAdVariation = async (
  sampleAdBase64: string,
  sampleAdMimeType: string,
  productPrompt: string | null,
  productImage?: { base64: string, mimeType: string }
): Promise<string | null> => {
  const model = 'gemini-2.5-flash-image-preview';

  const sampleAdPart = {
    inlineData: {
      data: sampleAdBase64,
      mimeType: sampleAdMimeType,
    },
  };

  const parts: Part[] = [sampleAdPart];

  if (productImage) {
    parts.push({
      inlineData: {
        data: productImage.base64,
        mimeType: productImage.mimeType,
      },
    });
  }

  parts.push({ text: getPrompt(!!productImage, productPrompt || '') });

  const response: GenerateContentResponse = await ai.models.generateContent({
    model,
    contents: { parts },
    config: {
      responseModalities: [Modality.IMAGE, Modality.TEXT],
    },
  });
  
  // The API can return multiple parts, we need to find the image part.
  const imagePart = response.candidates?.[0]?.content?.parts?.find(part => part.inlineData);

  if (imagePart && imagePart.inlineData) {
    return `data:${imagePart.inlineData.mimeType};base64,${imagePart.inlineData.data}`;
  }

  return null;
};
