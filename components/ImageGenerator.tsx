
import React, { useState } from 'react';
import { generateImage } from '../services/geminiService';
import Spinner from './common/Spinner';
import { PhotoIcon } from './common/Icon';

const ImageGenerator: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [imageUrl, setImageUrl] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim() || isLoading) return;

    setIsLoading(true);
    setError(null);
    setImageUrl(null);

    try {
      const url = await generateImage(prompt);
      setImageUrl(url);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-gray-800 rounded-lg shadow-xl p-6 md:p-8">
      <form onSubmit={handleSubmit}>
        <div className="flex flex-col md:flex-row gap-4">
          <input
            type="text"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="e.g., A majestic lion wearing a crown, studio lighting"
            className="flex-1 bg-gray-700 border border-gray-600 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
            disabled={isLoading}
          />
          <button
            type="submit"
            disabled={isLoading || !prompt.trim()}
            className="bg-blue-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-blue-700 disabled:bg-gray-600 disabled:cursor-not-allowed transition flex items-center justify-center gap-2"
          >
            {isLoading ? <Spinner /> : <PhotoIcon />}
            {isLoading ? 'Generating...' : 'Generate Image'}
          </button>
        </div>
      </form>

      {error && <p className="mt-6 text-center text-red-400 bg-red-900/50 p-3 rounded-lg">{error}</p>}
      
      <div className="mt-8 flex justify-center items-center aspect-square bg-gray-900/50 rounded-lg overflow-hidden border-2 border-dashed border-gray-700">
        {isLoading && (
          <div className="text-center text-gray-400">
            <Spinner large />
            <p className="mt-4">Conjuring pixels from the digital ether...</p>
          </div>
        )}
        {imageUrl && !isLoading && (
          <img src={imageUrl} alt={prompt} className="object-contain w-full h-full" />
        )}
        {!imageUrl && !isLoading && (
          <div className="text-center text-gray-500 p-4">
             <PhotoIcon className="mx-auto h-16 w-16" />
            <p className="mt-4">Your generated image will appear here.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ImageGenerator;
