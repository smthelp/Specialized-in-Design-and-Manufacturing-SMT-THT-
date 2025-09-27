
import React, { useState, useMemo } from 'react';
import { Icon } from './Icon';

interface AdGeneratorProps {
  sampleAd: File | null;
  setSampleAd: (file: File | null) => void;
  productPrompts: string;
  setProductPrompts: (prompts: string) => void;
  productImages: File[];
  setProductImages: (files: File[]) => void;
  onGenerate: () => void;
  isLoading: boolean;
  error: string | null;
}

const FileInput: React.FC<{
    file: File | null;
    setFile: (file: File | null) => void;
    id: string;
    label: string;
    description: string;
}> = ({ file, setFile, id, label, description }) => {
    const previewUrl = useMemo(() => (file ? URL.createObjectURL(file) : null), [file]);

    return (
        <div>
            <label htmlFor={id} className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{label}</label>
            <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 dark:border-gray-600 border-dashed rounded-md">
                <div className="space-y-1 text-center">
                    {previewUrl ? (
                        <img src={previewUrl} alt="Preview" className="mx-auto h-24 w-auto object-contain rounded-md" />
                    ) : (
                        <Icon name="upload" className="mx-auto h-12 w-12 text-gray-400" />
                    )}
                    <div className="flex text-sm text-gray-600 dark:text-gray-400">
                        <label htmlFor={id} className="relative cursor-pointer bg-white dark:bg-gray-800 rounded-md font-medium text-blue-600 dark:text-blue-400 hover:text-blue-500 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-blue-500 dark:focus-within:ring-offset-gray-900">
                            <span>Upload a file</span>
                            <input id={id} name={id} type="file" className="sr-only" accept="image/*" onChange={e => setFile(e.target.files ? e.target.files[0] : null)} />
                        </label>
                        <p className="pl-1">or drag and drop</p>
                    </div>
                    <p className="text-xs text-gray-500 dark:text-gray-500">{description}</p>
                    {file && <p className="text-xs text-green-600 dark:text-green-400 pt-2 font-semibold">{file.name}</p>}
                </div>
            </div>
        </div>
    );
};

const AdGenerator: React.FC<AdGeneratorProps> = ({
  sampleAd,
  setSampleAd,
  productPrompts,
  setProductPrompts,
  productImages,
  setProductImages,
  onGenerate,
  isLoading,
  error
}) => {
  const [inputType, setInputType] = useState<'text' | 'image'>('text');

  return (
    <div className="space-y-8">
      <div className="p-6 bg-white dark:bg-gray-800 rounded-lg shadow-md border border-gray-200 dark:border-gray-700">
        <h2 className="text-lg font-semibold mb-4 border-b border-gray-200 dark:border-gray-700 pb-3">Step 1: Upload Sample Ad</h2>
        <FileInput 
          file={sampleAd}
          setFile={setSampleAd}
          id="sample-ad-upload"
          label="Sample Advertisement"
          description="PNG, JPG, GIF up to 10MB"
        />
      </div>

      <div className="p-6 bg-white dark:bg-gray-800 rounded-lg shadow-md border border-gray-200 dark:border-gray-700">
        <h2 className="text-lg font-semibold mb-4 border-b border-gray-200 dark:border-gray-700 pb-3">Step 2: Provide New Products</h2>
        
        <div className="flex border-b border-gray-200 dark:border-gray-700">
            <button onClick={() => setInputType('text')} className={`px-4 py-2 text-sm font-medium transition-colors ${inputType === 'text' ? 'border-b-2 border-blue-500 text-blue-600 dark:text-blue-400' : 'text-gray-500 hover:text-gray-700 dark:hover:text-gray-300'}`}>
                By Text Prompt
            </button>
            <button onClick={() => setInputType('image')} className={`px-4 py-2 text-sm font-medium transition-colors ${inputType === 'image' ? 'border-b-2 border-blue-500 text-blue-600 dark:text-blue-400' : 'text-gray-500 hover:text-gray-700 dark:hover:text-gray-300'}`}>
                By Image Upload
            </button>
        </div>

        <div className="mt-4">
            {inputType === 'text' && (
                 <div>
                    <label htmlFor="product-prompts" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Product Descriptions</label>
                    <textarea
                        id="product-prompts"
                        rows={5}
                        className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-md bg-gray-50 dark:bg-gray-700 focus:ring-blue-500 focus:border-blue-500"
                        placeholder="a red sports car&#10;a futuristic blue chair&#10;a golden retriever puppy"
                        value={productPrompts}
                        onChange={e => {setProductPrompts(e.target.value); setProductImages([])}}
                    />
                     <p className="mt-2 text-xs text-gray-500 dark:text-gray-500">Enter one product description per line. Each line will generate one ad variation.</p>
                </div>
            )}

            {inputType === 'image' && (
                <div>
                     <label htmlFor="product-images" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Product Photos</label>
                     <input
                        id="product-images"
                        type="file"
                        multiple
                        accept="image/*"
                        className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 dark:file:bg-blue-900/50 file:text-blue-700 dark:file:text-blue-300 hover:file:bg-blue-100"
                        onChange={e => {setProductImages(Array.from(e.target.files || [])); setProductPrompts('')}}
                    />
                    <p className="mt-2 text-xs text-gray-500 dark:text-gray-500">Each selected image will generate one ad variation.</p>
                    {productImages.length > 0 && (
                        <div className="mt-2 text-xs text-green-600 dark:text-green-400 font-semibold">
                            {productImages.length} image{productImages.length > 1 ? 's' : ''} selected.
                        </div>
                    )}
                </div>
            )}
        </div>
      </div>
      
       {error && <div className="p-4 bg-red-100 dark:bg-red-900/30 border border-red-400 dark:border-red-600 text-red-700 dark:text-red-300 rounded-md text-sm">{error}</div>}

      <button
        onClick={onGenerate}
        disabled={isLoading}
        className="w-full font-orbitron flex items-center justify-center py-3 px-4 bg-blue-600 text-white font-bold rounded-lg shadow-md hover:bg-blue-700 disabled:bg-gray-400 dark:disabled:bg-gray-600 transition-all duration-300 transform hover:scale-105 disabled:scale-100"
      >
        {isLoading ? (
            <>
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Generating...
            </>
        ) : "Generate Variations"}
      </button>
    </div>
  );
};

export default AdGenerator;
