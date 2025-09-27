
import React, { useState, useEffect, useCallback } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import AdGenerator from './components/AdGenerator';
import ResultsDisplay from './components/ResultsDisplay';
import { AdVariation, AppStatus } from './types';
import { generateAdVariation } from './services/geminiService';
import { fileToBase64 } from './utils/fileUtils';

const App: React.FC = () => {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [sampleAd, setSampleAd] = useState<File | null>(null);
  const [productPrompts, setProductPrompts] = useState<string>('');
  const [productImages, setProductImages] = useState<File[]>([]);
  const [variations, setVariations] = useState<AdVariation[]>([]);
  const [status, setStatus] = useState<AppStatus>('idle');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prevTheme => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  const handleGenerate = useCallback(async () => {
    if (!sampleAd) {
      setError('Please upload a sample advertisement.');
      return;
    }
    if (productPrompts && productImages.length > 0) {
      setError('Please use either text prompts or product images, not both.');
      return;
    }
    if (!productPrompts && productImages.length === 0) {
      setError('Please provide at least one text prompt or one product image.');
      return;
    }

    setError(null);
    setStatus('loading');
    setVariations([]);

    try {
      const { base64: sampleAdBase64, mimeType: sampleAdMimeType } = await fileToBase64(sampleAd);
      const tasks: { type: 'prompt' | 'image', data: string | File }[] = [];
      
      if (productPrompts) {
        productPrompts.split('\n').filter(p => p.trim() !== '').forEach(p => tasks.push({ type: 'prompt', data: p }));
      } else {
        productImages.forEach(img => tasks.push({ type: 'image', data: img }));
      }
      
      // FIX: Explicitly type initialVariations as AdVariation[] to prevent type widening of the status property.
      const initialVariations: AdVariation[] = tasks.map((task, index) => ({
        id: `${Date.now()}-${index}`,
        source: task.type === 'prompt' ? task.data as string : (task.data as File).name,
        status: 'loading',
        imageUrl: null,
      }));
      setVariations(initialVariations);

      const generatedVariations: AdVariation[] = [...initialVariations];

      for (let i = 0; i < tasks.length; i++) {
        const task = tasks[i];
        try {
          let newImageBase64: string | null = null;
          if (task.type === 'prompt') {
            newImageBase64 = await generateAdVariation(sampleAdBase64, sampleAdMimeType, task.data as string);
          } else {
            const { base64: productImageBase64, mimeType: productImageMimeType } = await fileToBase64(task.data as File);
            newImageBase64 = await generateAdVariation(sampleAdBase64, sampleAdMimeType, null, { base64: productImageBase64, mimeType: productImageMimeType });
          }

          if (newImageBase64) {
            generatedVariations[i] = { ...generatedVariations[i], status: 'completed', imageUrl: newImageBase64 };
          } else {
            throw new Error('Image generation failed.');
          }
        } catch (e) {
          console.error(`Error generating variation for task ${i}:`, e);
          generatedVariations[i] = { ...generatedVariations[i], status: 'error' };
        } finally {
            setVariations([...generatedVariations]);
        }
      }
      setStatus('completed');
    } catch (e) {
      console.error(e);
      const errorMessage = e instanceof Error ? e.message : 'An unknown error occurred.';
      setError(`Generation failed: ${errorMessage}`);
      setStatus('error');
    }
  }, [sampleAd, productPrompts, productImages]);

  return (
    <div className="bg-gray-100 dark:bg-gray-900 min-h-screen text-gray-800 dark:text-gray-200 transition-colors duration-300">
      <Header theme={theme} toggleTheme={toggleTheme} />
      <main className="container mx-auto px-4 py-8 md:py-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          <div className="lg:pr-8">
            <h1 className="font-orbitron text-3xl md:text-4xl font-bold mb-2 text-blue-600 dark:text-blue-400">Ad Variation Builder Pro</h1>
            <p className="text-gray-600 dark:text-gray-400 mb-8">
              Batch produce ad variations with AI. Upload a sample ad, provide new products, and let our AI generate stunning, style-consistent visuals.
            </p>
            <AdGenerator
              sampleAd={sampleAd}
              setSampleAd={setSampleAd}
              productPrompts={productPrompts}
              setProductPrompts={setProductPrompts}
              productImages={productImages}
              setProductImages={setProductImages}
              onGenerate={handleGenerate}
              isLoading={status === 'loading'}
              error={error}
            />
          </div>
          <div className="lg:pl-8">
            <ResultsDisplay variations={variations} status={status} />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default App;