export interface PromptStyle {
  id: string;
  type: string;
  label: string;
  promptText: string;
  description: string;
}

/**
 * Array of prompt styles for image generation.
 * Each style wraps the user's input with specific artistic direction.
 * 
 * Use {{userInput}} as placeholder for the user's prompt.
 */
export const promptStyles: PromptStyle[] = [
  {
    id: 'basic',
    type: 'basic',
    label: 'Basic',
    promptText: 'Create an illustration: {{userInput}}',
    description: 'Straightforward image generation',
  },
  {
    id: 'minimalist',
    type: 'minimalist',
    label: 'Minimalist',
    promptText: 'Create a clean, minimalist illustration with simple shapes, soft colors, and plenty of white space: {{userInput}}',
    description: 'Clean and simple with soft colors',
  },
  {
    id: 'artistic',
    type: 'artistic',
    label: 'Artistic',
    promptText: 'Create an artistic, painterly illustration with expressive brushstrokes and a warm color palette: {{userInput}}',
    description: 'Expressive and painterly',
  },
  {
    id: 'sketch',
    type: 'sketch',
    label: 'Sketch',
    promptText: 'Create a charming hand-drawn sketch illustration with pencil-like lines and a gentle, whimsical feel: {{userInput}}',
    description: 'Hand-drawn sketch style',
  },
  {
    id: 'educational',
    type: 'educational',
    label: 'Educational',
    promptText: 'Create a clear, friendly educational illustration suitable for children aged 9-15, with bright colors and easy-to-understand imagery: {{userInput}}',
    description: 'Kid-friendly educational style',
  },
  {
    id: 'watercolor',
    type: 'watercolor',
    label: 'Watercolor',
    promptText: 'Create a soft watercolor illustration with gentle color washes, fluid edges, and a dreamy atmosphere: {{userInput}}',
    description: 'Soft watercolor painting',
  },
];

/**
 * Interpolates user input into a prompt template.
 * Replaces {{userInput}} placeholder with the actual user prompt.
 */
export function buildPrompt(styleId: string, userInput: string): string {
  const style = promptStyles.find((s) => s.id === styleId);
  
  if (!style) {
    // Fallback to basic style if not found
    return `Create an illustration: ${userInput}`;
  }
  
  return style.promptText.replace('{{userInput}}', userInput);
}

/**
 * Gets a prompt style by ID.
 */
export function getPromptStyle(styleId: string): PromptStyle | undefined {
  return promptStyles.find((s) => s.id === styleId);
}

