'use client';

import { useState } from 'react';
import { promptStyles, promptModes } from '@/lib/prompts';

interface GeneratorFormProps {
  onGenerate: (prompt: string, count: number, styleId: string, modeId: string) => Promise<void>;
  isLoading: boolean;
}

export default function GeneratorForm({ onGenerate, isLoading }: GeneratorFormProps) {
  const [prompt, setPrompt] = useState('');
  const [count, setCount] = useState(3);
  const [styleId, setStyleId] = useState('minimalist');
  const [modeId, setModeId] = useState('scene');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim() || isLoading) return;
    await onGenerate(prompt, count, styleId, modeId);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Prompt Input */}
      <div className="space-y-2">
        <label
          htmlFor="prompt"
          className="block text-sm font-medium text-warmth-700 dark:text-warmth-200"
        >
          What would you like to create?
        </label>
        <textarea
          id="prompt"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Enter words to combine... e.g., 'rug, mug, bug'"
          rows={3}
          className="w-full px-4 py-3 rounded-xl border-2 border-warmth-200 dark:border-warmth-700/50 
                     bg-white dark:bg-warmth-900/30 
                     text-warmth-800 dark:text-warmth-100
                     placeholder-warmth-400 dark:placeholder-warmth-500
                     focus:border-warmth-400 dark:focus:border-warmth-500 
                     focus:ring-2 focus:ring-warmth-200 dark:focus:ring-warmth-700/30
                     transition-all duration-200 outline-none resize-none"
          disabled={isLoading}
        />
      </div>

      {/* Style and Mode Row */}
      <div className="flex flex-col sm:flex-row gap-4">
        {/* Style Dropdown */}
        <div className="flex-1 space-y-2">
          <label
            htmlFor="style"
            className="block text-sm font-medium text-warmth-700 dark:text-warmth-200"
          >
            Style
          </label>
          <select
            id="style"
            value={styleId}
            onChange={(e) => setStyleId(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border-2 border-warmth-200 dark:border-warmth-700/50 
                       bg-white dark:bg-warmth-900/30 
                       text-warmth-800 dark:text-warmth-100
                       focus:border-warmth-400 dark:focus:border-warmth-500 
                       focus:ring-2 focus:ring-warmth-200 dark:focus:ring-warmth-700/30
                       transition-all duration-200 outline-none cursor-pointer"
            disabled={isLoading}
          >
            {promptStyles.map((style) => (
              <option key={style.id} value={style.id}>
                {style.label}
              </option>
            ))}
          </select>
        </div>

        {/* Mode Dropdown */}
        <div className="flex-1 space-y-2">
          <label
            htmlFor="mode"
            className="block text-sm font-medium text-warmth-700 dark:text-warmth-200"
          >
            Mode
          </label>
          <select
            id="mode"
            value={modeId}
            onChange={(e) => setModeId(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border-2 border-warmth-200 dark:border-warmth-700/50 
                       bg-white dark:bg-warmth-900/30 
                       text-warmth-800 dark:text-warmth-100
                       focus:border-warmth-400 dark:focus:border-warmth-500 
                       focus:ring-2 focus:ring-warmth-200 dark:focus:ring-warmth-700/30
                       transition-all duration-200 outline-none cursor-pointer"
            disabled={isLoading}
          >
            {promptModes.map((mode) => (
              <option key={mode.id} value={mode.id}>
                {mode.label}
              </option>
            ))}
          </select>
        </div>

        {/* Count Input */}
        <div className="w-full sm:w-28 space-y-2">
          <label
            htmlFor="count"
            className="block text-sm font-medium text-warmth-700 dark:text-warmth-200"
          >
            Count
          </label>
          <input
            id="count"
            type="number"
            min={1}
            max={10}
            value={count}
            onChange={(e) => setCount(Math.min(10, Math.max(1, parseInt(e.target.value) || 1)))}
            className="w-full px-4 py-3 rounded-xl border-2 border-warmth-200 dark:border-warmth-700/50 
                       bg-white dark:bg-warmth-900/30 
                       text-warmth-800 dark:text-warmth-100
                       focus:border-warmth-400 dark:focus:border-warmth-500 
                       focus:ring-2 focus:ring-warmth-200 dark:focus:ring-warmth-700/30
                       transition-all duration-200 outline-none text-center"
            disabled={isLoading}
          />
        </div>
      </div>

      {/* Generate Button */}
      <button
        type="submit"
        disabled={isLoading || !prompt.trim()}
        className="w-full py-4 px-6 rounded-xl font-semibold text-white
                   bg-gradient-to-r from-warmth-500 to-rose-400
                   hover:from-warmth-600 hover:to-rose-500
                   disabled:from-warmth-300 disabled:to-rose-300 dark:disabled:from-warmth-700 dark:disabled:to-rose-700
                   disabled:cursor-not-allowed
                   transform hover:scale-[1.02] active:scale-[0.98]
                   transition-all duration-200
                   shadow-lg hover:shadow-xl disabled:shadow-none"
      >
        {isLoading ? (
          <span className="flex items-center justify-center gap-2">
            <svg
              className="animate-spin h-5 w-5"
              viewBox="0 0 24 24"
              fill="none"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              />
            </svg>
            Creating magic...
          </span>
        ) : (
          <span className="flex items-center justify-center gap-2">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"
              />
            </svg>
            Generate Images
          </span>
        )}
      </button>
    </form>
  );
}
