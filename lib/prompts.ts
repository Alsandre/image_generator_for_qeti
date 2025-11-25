export interface PromptStyle {
  id: string;
  label: string;
  description: string;
}

export interface PromptMode {
  id: string;
  label: string;
  description: string;
}

/**
 * Available visual styles for image generation.
 */
export const promptStyles: PromptStyle[] = [
  {
    id: 'minimalist',
    label: 'Minimalist Illustration',
    description: 'Clean, simple sketch with clear symbolism',
  },
  {
    id: 'animation',
    label: 'Animation',
    description: 'Simple 2D cartoon animation style',
  },
  {
    id: 'realistic',
    label: 'Realistic',
    description: 'Photorealistic imagery',
  },
];

/**
 * Available composition modes for how to interpret user input.
 */
export const promptModes: PromptMode[] = [
  {
    id: 'scene',
    label: 'Scene',
    description: 'Combine elements into a cohesive narrative scene',
  },
];

/**
 * Builds the final prompt combining style, mode, and user input.
 */
export function buildPrompt(styleId: string, modeId: string, userInput: string): string {
  const parts: string[] = [];

  // Style-specific instructions
  switch (styleId) {
    case 'minimalist':
      parts.push('Generate a minimalistic illustration.');
      parts.push('Style: Clean, minimalist sketch with simple shapes, soft colors, and clear symbolism.');
      parts.push('The image should be simple and memorable.');
      parts.push('No text in the image.');
      break;
    case 'animation':
      parts.push('Generate an illustration in simple 2D animation style.');
      parts.push('Style: Cartoon-like with clean lines, bright colors, and friendly characters.');
      parts.push('Think simple animated TV show aesthetic.');
      parts.push('No text in the image.');
      break;
    case 'realistic':
      parts.push('Generate a photorealistic image.');
      parts.push('Style: Realistic, detailed, like a high-quality photograph.');
      parts.push('Natural lighting and accurate proportions.');
      parts.push('No text in the image.');
      break;
    default:
      parts.push('Generate an illustration.');
  }

  // Mode-specific instructions
  switch (modeId) {
    case 'scene':
      parts.push('IMPORTANT: Create a single cohesive SCENE that combines all the given elements together.');
      parts.push('Do NOT draw the elements separately - instead, compose them into one unified narrative scene where they interact with each other.');
      parts.push('Think of it as telling a mini story with these elements.');
      break;
    default:
      // No additional mode instructions
      break;
  }

  // User input
  parts.push(`Elements to include: "${userInput.trim()}"`);

  // Final instruction
  parts.push('Create the image now.');

  return parts.join(' ');
}

/**
 * Gets a prompt style by ID.
 */
export function getPromptStyle(styleId: string): PromptStyle | undefined {
  return promptStyles.find((s) => s.id === styleId);
}

/**
 * Gets a prompt mode by ID.
 */
export function getPromptMode(modeId: string): PromptMode | undefined {
  return promptModes.find((m) => m.id === modeId);
}
