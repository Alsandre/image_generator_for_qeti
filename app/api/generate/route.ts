import { google } from '@ai-sdk/google';
import { generateText } from 'ai';
import { NextRequest, NextResponse } from 'next/server';
import { buildPrompt, getPromptStyle } from '@/lib/prompts';

// Extend the GeneratedFile type to include base64Data property
interface GeneratedFileWithBase64 {
  mediaType: string;
  base64Data?: string;
  uint8ArrayData?: Uint8Array;
}

// Request body type
interface GenerateRequestBody {
  prompt: string;
  count: number;
  styleId: string;
}

export async function POST(request: NextRequest) {
  try {
    const body: GenerateRequestBody = await request.json();
    const { prompt, count, styleId } = body;

    // Validate prompt
    if (!prompt || typeof prompt !== 'string' || prompt.trim().length === 0) {
      return NextResponse.json(
        { message: 'Invalid prompt. Please provide a non-empty string.' },
        { status: 400 }
      );
    }

    // Validate count (1-10)
    if (!count || count < 1 || count > 10 || !Number.isInteger(count)) {
      return NextResponse.json(
        { message: 'Invalid count. Must be an integer between 1 and 10.' },
        { status: 400 }
      );
    }

    // Validate styleId
    if (!styleId || !getPromptStyle(styleId)) {
      return NextResponse.json(
        { message: 'Invalid styleId. Please select a valid style.' },
        { status: 400 }
      );
    }

    // Build the final prompt with style template
    const finalPrompt = buildPrompt(styleId, prompt.trim());

    // Use Gemini model for image generation
    const model = google('gemini-2.0-flash-exp');

    // Generate all images in parallel
    const generationPromises = Array.from({ length: count }, () =>
      generateText({
        model: model,
        prompt: finalPrompt,
      })
    );

    const results = await Promise.all(generationPromises);

    // Extract images from all results
    const images: string[] = [];
    for (const result of results) {
      if (result.files) {
        for (const file of result.files) {
          if (file.mediaType.startsWith('image/')) {
            // Type assertion to our extended interface
            const fileWithData = file as unknown as GeneratedFileWithBase64;

            if (!fileWithData.base64Data) {
              console.error('No base64Data found in file:', file);
              continue;
            }

            const dataUrl = `data:${fileWithData.mediaType};base64,${fileWithData.base64Data}`;
            images.push(dataUrl);
            break; // Only take first image per generation
          }
        }
      }
    }

    return NextResponse.json({
      images: images,
      count: images.length,
      style: styleId,
    });
  } catch (error) {
    console.error('Image generation error:', error);
    return NextResponse.json(
      {
        message: 'An internal server error occurred during image generation.',
        error: error instanceof Error ? error.message : String(error),
      },
      { status: 500 }
    );
  }
}

