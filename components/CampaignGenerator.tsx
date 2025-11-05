
import React, { useState } from 'react';
import type { CampaignData } from '../types';
import { generateCampaignContent, generateImage } from '../services/geminiService';
import Spinner from './common/Spinner';
import { SparklesIcon } from './common/Icon';
import { marked } from 'marked';

const CampaignGenerator: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [loadingStep, setLoadingStep] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [campaign, setCampaign] = useState<CampaignData | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim() || isLoading) return;

    setIsLoading(true);
    setError(null);
    setCampaign(null);

    try {
      setLoadingStep('Crafting compelling copy...');
      const content = await generateCampaignContent(prompt);

      setLoadingStep('Generating stunning visuals...');
      const imageUrl = await generateImage(content.imagePrompt);

      setCampaign({
        subject: content.subject,
        body: content.body,
        imageUrl: imageUrl,
      });

    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred during campaign generation.');
    } finally {
      setIsLoading(false);
      setLoadingStep('');
    }
  };

  return (
    <div className="bg-gray-800 rounded-lg shadow-xl p-6 md:p-8">
      <form onSubmit={handleSubmit} className="mb-8">
        <label htmlFor="campaign-prompt" className="block text-lg font-medium text-gray-300 mb-2">
          Describe your campaign
        </label>
        <textarea
          id="campaign-prompt"
          rows={3}
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="e.g., A summer sale for our new line of artisanal coffee beans."
          className="w-full bg-gray-700 border border-gray-600 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
          disabled={isLoading}
        />
        <button
          type="submit"
          disabled={isLoading || !prompt.trim()}
          className="mt-4 w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold py-3 px-6 rounded-lg hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition flex items-center justify-center gap-2"
        >
          {isLoading ? <Spinner /> : <SparklesIcon />}
          {isLoading ? loadingStep : 'Generate Campaign'}
        </button>
      </form>
      
      {error && <p className="text-center text-red-400 bg-red-900/50 p-3 rounded-lg">{error}</p>}
      
      {!campaign && !isLoading && (
        <div className="text-center text-gray-500 border-2 border-dashed border-gray-700 p-12 rounded-lg">
          <SparklesIcon className="mx-auto h-16 w-16" />
          <p className="mt-4">Your generated campaign will appear here.</p>
        </div>
      )}

      {campaign && (
        <div className="space-y-8 animate-fade-in">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="w-full aspect-square rounded-lg overflow-hidden bg-gray-700">
               <img src={campaign.imageUrl} alt="Campaign Visual" className="w-full h-full object-cover" />
            </div>
            <div className="space-y-4">
              <div>
                <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider">Subject</h3>
                <p className="text-2xl font-bold bg-gray-700 p-4 rounded-lg">{campaign.subject}</p>
              </div>
            </div>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-2">Email Body</h3>
            <div className="prose prose-invert prose-lg max-w-none bg-gray-700 p-6 rounded-lg" dangerouslySetInnerHTML={{ __html: marked.parse(campaign.body) as string }} />
          </div>
        </div>
      )}
    </div>
  );
};

export default CampaignGenerator;