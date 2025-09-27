
import React, { useCallback } from 'react';
import { AdVariation, AppStatus } from '../types';
import { Icon } from './Icon';

// This is to inform TypeScript that JSZip is available globally
declare const JSZip: any;

interface ResultsDisplayProps {
  variations: AdVariation[];
  status: AppStatus;
}

const VariationCard: React.FC<{ variation: AdVariation }> = ({ variation }) => {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md border border-gray-200 dark:border-gray-700 overflow-hidden transition-all duration-300 hover:shadow-xl hover:border-blue-500 dark:hover:border-blue-400">
      <div className="aspect-w-1 aspect-h-1 bg-gray-100 dark:bg-gray-700 flex items-center justify-center">
        {variation.status === 'loading' && (
          <div className="p-4 text-center">
            <svg className="animate-spin mx-auto h-8 w-8 text-blue-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            <p className="text-sm mt-2 text-gray-500 dark:text-gray-400">Generating...</p>
          </div>
        )}
        {variation.status === 'completed' && variation.imageUrl && (
          <img src={variation.imageUrl} alt={`Variation for ${variation.source}`} className="object-cover w-full h-full" />
        )}
        {variation.status === 'error' && (
          <div className="p-4 text-center">
             <p className="text-sm text-red-500 dark:text-red-400">Generation Failed</p>
          </div>
        )}
      </div>
      <div className="p-3 bg-gray-50 dark:bg-gray-800/50 border-t border-gray-200 dark:border-gray-700">
        <p className="text-xs text-gray-500 dark:text-gray-400 truncate" title={variation.source}>
          Source: <span className="font-medium text-gray-700 dark:text-gray-300">{variation.source}</span>
        </p>
        {variation.status === 'completed' && variation.imageUrl && (
          <a
            href={variation.imageUrl}
            download={`variation-${variation.id}.png`}
            className="mt-2 w-full flex items-center justify-center text-xs py-1.5 px-3 bg-blue-500 text-white font-semibold rounded hover:bg-blue-600 transition-colors"
          >
            <Icon name="download" className="w-4 h-4 mr-1" />
            Download
          </a>
        )}
      </div>
    </div>
  );
};


const ResultsDisplay: React.FC<ResultsDisplayProps> = ({ variations, status }) => {
  const completedVariations = variations.filter(v => v.status === 'completed' && v.imageUrl);

  const downloadAll = useCallback(async () => {
    if (typeof JSZip === 'undefined') {
        alert('Could not initiate download. JSZip library not found.');
        return;
    }
    const zip = new JSZip();
    for (const variation of completedVariations) {
        if (variation.imageUrl) {
            const response = await fetch(variation.imageUrl);
            const blob = await response.blob();
            const filename = `variation-${variation.source.replace(/[^a-z0-9]/gi, '_').toLowerCase()}.png`;
            zip.file(filename, blob);
        }
    }
    zip.generateAsync({ type: 'blob' }).then((content) => {
        const link = document.createElement('a');
        link.href = URL.createObjectURL(content);
        link.download = 'ad_variations.zip';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    });
  }, [completedVariations]);


  const renderContent = () => {
    if (status === 'idle' && variations.length === 0) {
      return (
        <div className="text-center py-16 px-4 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg">
          <h3 className="text-lg font-medium text-gray-900 dark:text-white">Your results will appear here</h3>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">Fill out the form and click "Generate Variations" to start.</p>
        </div>
      );
    }
    
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {variations.map(v => <VariationCard key={v.id} variation={v} />)}
        </div>
    );
  };

  return (
    <div className="p-6 bg-white dark:bg-gray-800 rounded-lg shadow-md border border-gray-200 dark:border-gray-700 h-full">
      <div className="flex justify-between items-center mb-4 border-b border-gray-200 dark:border-gray-700 pb-3">
        <h2 className="text-lg font-semibold">Generated Variations</h2>
        {completedVariations.length > 1 && (
            <button
                onClick={downloadAll}
                className="flex items-center text-sm py-2 px-3 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 transition-colors"
            >
                <Icon name="download" className="w-4 h-4 mr-2" />
                Download All (.zip)
            </button>
        )}
      </div>
      <div className="space-y-4">
        {renderContent()}
      </div>
    </div>
  );
};

export default ResultsDisplay;
