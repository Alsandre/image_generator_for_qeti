import { google } from '@ai-sdk/google';
import { generateText } from 'ai';
import { NextRequest, NextResponse } from 'next/server';
import { buildPrompt, getPromptStyle, getPromptMode } from '@/lib/prompts';

// Extend the GeneratedFile type to include base64Data property
interface GeneratedFileWithBase64 {
  mediaType: string;
  base64Data?: string;
  uint8ArrayData?: Uint8Array;
}

// Extend generateText parameter type to include experimental Gemini 3 properties
type GenerateTextParams = Parameters<typeof generateText>[0];
type ExtendedGenerateTextOptions = GenerateTextParams & {
  experimental_attachments?: unknown;
  experimental_providerMetadata?: {
    thinkingLevel?: 'low' | 'medium' | 'high';
    mediaResolution?: 'low' | 'medium' | 'high';
  };
};

// Request body type
interface GenerateRequestBody {
  prompt: string;
  count: number;
  styleId: string;
  modeId: string;
}

export async function POST(request: NextRequest) {
  try {
    const body: GenerateRequestBody = await request.json();
    const { prompt, count, styleId, modeId } = body;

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

    // Validate modeId
    if (!modeId || !getPromptMode(modeId)) {
      return NextResponse.json(
        { message: 'Invalid modeId. Please select a valid mode.' },
        { status: 400 }
      );
    }

    // Build the final prompt with style and mode
    const finalPrompt = buildPrompt(styleId, modeId, prompt.trim());

    console.log('[Generate] Request received:', { prompt, count, styleId, modeId });
    console.log('[Generate] Final prompt:', finalPrompt);

    // Use Gemini 3 with speed-optimized parameters (same as working example)
    const model = google('gemini-3-pro-image-preview');

    console.log('[Generate] Starting parallel generation of', count, 'images...');

    // Generate all images in parallel
    const generationPromises = Array.from({ length: count }, () =>
      generateText({
        model: model,
        prompt: finalPrompt,
        // Gemini 3 speed optimization parameters
        experimental_attachments: undefined,
        experimental_providerMetadata: {
          thinkingLevel: 'low',
          mediaResolution: 'low',
        },
      } as ExtendedGenerateTextOptions)
    );

    const results = await Promise.all(generationPromises);

    console.log('[Generate] Generation complete. Results count:', results.length);

    // Extract images from all results
    const images: string[] = [];
    for (let i = 0; i < results.length; i++) {
      const result = results[i];
      console.log(`[Generate] Result ${i + 1}: files count =`, result.files?.length || 0);
      
      if (!result.files || result.files.length === 0) {
        console.log(`[Generate] Result ${i + 1}: No files in result. Full result keys:`, Object.keys(result));
        continue;
      }

      for (const file of result.files) {
        console.log(`[Generate] Result ${i + 1}: File mediaType =`, file.mediaType);
        console.log(`[Generate] Result ${i + 1}: File keys =`, Object.keys(file));
        
        if (file.mediaType.startsWith('image/')) {
          // Type assertion to our extended interface
          const fileWithData = file as unknown as GeneratedFileWithBase64;

          if (!fileWithData.base64Data) {
            console.error(`[Generate] Result ${i + 1}: No base64Data found in file. Available keys:`, Object.keys(fileWithData));
            // Log first 100 chars of each property to see what's there
            for (const [key, value] of Object.entries(fileWithData)) {
              const preview = typeof value === 'string' ? value.substring(0, 100) : typeof value;
              console.log(`[Generate] Result ${i + 1}: file.${key} =`, preview);
            }
            continue;
          }

          console.log(`[Generate] Result ${i + 1}: base64Data found, length =`, fileWithData.base64Data.length);
          const dataUrl = `data:${fileWithData.mediaType};base64,${fileWithData.base64Data}`;
          images.push(dataUrl);
          break; // Only take first image per generation
        }
      }
    }

    console.log('[Generate] Total images extracted:', images.length);

    return NextResponse.json({
      images: images,
      count: images.length,
      style: styleId,
      mode: modeId,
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
