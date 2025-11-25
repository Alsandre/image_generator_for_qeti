'use client';

import { useState } from 'react';
import ThemeToggle from '@/components/ThemeToggle';
import GeneratorForm from '@/components/GeneratorForm';
import ImageGrid from '@/components/ImageGrid';

interface GenerateResponse {
  images: string[];
  count: number;
  style: string;
  mode: string;
}

export default function Home() {
  const [images, setImages] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async (prompt: string, count: number, styleId: string, modeId: string) => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ prompt, count, styleId, modeId }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Failed to generate images');
      }

      const data: GenerateResponse = await response.json();
      setImages(data.images);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong');
      console.error('Generation error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="min-h-screen">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-warmth-50/80 dark:bg-warmth-900/80 border-b border-warmth-200/50 dark:border-warmth-700/30">
        <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-xl">🎨</span>
            <h1 className="text-lg font-semibold text-warmth-700 dark:text-warmth-200">
              Image Generator
            </h1>
            <span className="hidden sm:inline text-xs text-rose-400 dark:text-rose-300 ml-1">
              for Qeti ♥
            </span>
          </div>
          <ThemeToggle />
        </div>
      </header>

      {/* Main Content */}
      <div className="pt-20 pb-12 px-4">
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Hero Section */}
          <section className="text-center space-y-3 py-8">
            <h2 className="text-2xl sm:text-3xl font-bold text-warmth-800 dark:text-warmth-100">
              Create Beautiful Images
            </h2>
            <p className="text-warmth-600 dark:text-warmth-300 max-w-md mx-auto">
              Enter words to combine into a scene, pick a style, and let the magic happen ✨
            </p>
          </section>

          {/* Generator Form */}
          <section className="bg-white/60 dark:bg-warmth-800/20 rounded-3xl p-6 sm:p-8 shadow-lg shadow-warmth-200/30 dark:shadow-warmth-900/50 backdrop-blur-sm border border-warmth-200/50 dark:border-warmth-700/30">
            <GeneratorForm onGenerate={handleGenerate} isLoading={isLoading} />
          </section>

          {/* Error Message */}
          {error && (
            <div className="p-4 rounded-xl bg-rose-100 dark:bg-rose-900/30 border border-rose-200 dark:border-rose-800/50 text-rose-700 dark:text-rose-300 text-center animate-fade-in">
              <p>{error}</p>
            </div>
          )}

          {/* Loading State */}
          {isLoading && (
            <div className="text-center py-12 animate-fade-in">
              <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-warmth-100 dark:bg-warmth-800/30">
                <svg
                  className="animate-spin h-5 w-5 text-warmth-500"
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
                <span className="text-warmth-600 dark:text-warmth-300">
                  Creating your images...
                </span>
              </div>
            </div>
          )}

          {/* Generated Images */}
          {!isLoading && images.length > 0 && (
            <section className="animate-fade-in">
              <ImageGrid images={images} />
            </section>
          )}

          {/* Empty State */}
          {!isLoading && images.length === 0 && !error && (
            <div className="text-center py-12 text-warmth-400 dark:text-warmth-500">
              <div className="text-5xl mb-4">🖼️</div>
              <p>Your generated images will appear here</p>
            </div>
          )}
        </div>
      </div>

      {/* Footer */}
      <footer className="fixed bottom-0 left-0 right-0 py-3 text-center text-xs text-warmth-400 dark:text-warmth-600 bg-warmth-50/80 dark:bg-warmth-900/80 backdrop-blur-sm border-t border-warmth-200/30 dark:border-warmth-700/20">
        Made with 💕 for English teaching
      </footer>
    </main>
  );
}
