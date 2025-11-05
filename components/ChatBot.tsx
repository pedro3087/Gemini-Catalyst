
import React, { useState, useRef, useEffect, useCallback } from 'react';
import type { ChatMessage } from '../types';
import { ai } from '../services/geminiService';
import type { Chat } from '@google/genai';
import { UserIcon, BotIcon, SendIcon, TrashIcon } from './common/Icon';
import Spinner from './common/Spinner';
import { marked } from 'marked';

const MAX_CONTEXT_MESSAGES = 30; // Visual limit for progress bar, not a hard API limit

const ChatBot: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const chatSessionRef = useRef<Chat | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const initializeChat = useCallback(() => {
    chatSessionRef.current = ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: "You are a helpful and friendly assistant. Keep your responses concise and easy to understand. Use Markdown for formatting.",
      },
    });
  }, []);

  useEffect(() => {
    initializeChat();
  }, [initializeChat]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(scrollToBottom, [messages]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage: ChatMessage = { role: 'user', parts: [{ text: input }] };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);
    setError(null);

    try {
        if (!chatSessionRef.current) {
            throw new Error("Chat session not initialized.");
        }
        
        const stream = await chatSessionRef.current.sendMessageStream({ message: input });

        let modelResponse = '';
        setMessages(prev => [...prev, { role: 'model', parts: [{ text: '' }] }]);

        for await (const chunk of stream) {
            const chunkText = chunk.text;
            modelResponse += chunkText;
            setMessages(prev => {
                const newMessages = [...prev];
                newMessages[newMessages.length - 1].parts[0].text = modelResponse;
                return newMessages;
            });
        }
    } catch (err) {
        setError('Sorry, something went wrong. Please try again.');
        console.error(err);
    } finally {
        setIsLoading(false);
    }
  };

  const handleClearChat = () => {
    setMessages([]);
    initializeChat();
    setError(null);
  };

  const contextPercentage = Math.min((messages.length / MAX_CONTEXT_MESSAGES) * 100, 100);

  const getProgressColor = () => {
    if (contextPercentage > 85) return 'bg-red-500';
    if (contextPercentage > 60) return 'bg-yellow-500';
    return 'bg-blue-500';
  };

  return (
    <div className="bg-gray-800 rounded-lg shadow-xl flex flex-col h-[70vh] max-h-[800px]">
      <div className="flex-1 p-6 overflow-y-auto">
        <div className="space-y-6">
          {messages.length === 0 && (
            <div className="text-center text-gray-400">
              <BotIcon className="mx-auto h-12 w-12 text-gray-500" />
              <p>Start a conversation with the Gemini Chat Bot!</p>
            </div>
          )}
          {messages.map((msg, index) => (
            <div key={index} className={`flex items-start gap-4 ${msg.role === 'user' ? 'justify-end' : ''}`}>
              {msg.role === 'model' && <div className="flex-shrink-0 h-8 w-8 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center"><BotIcon className="h-5 w-5" /></div>}
              <div className={`max-w-md p-4 rounded-xl ${msg.role === 'user' ? 'bg-blue-600 text-white rounded-br-none' : 'bg-gray-700 text-gray-200 rounded-bl-none'}`}>
                 <div className="prose prose-invert prose-sm" dangerouslySetInnerHTML={{ __html: marked.parse(msg.parts[0].text) as string }} />
              </div>
               {msg.role === 'user' && <div className="flex-shrink-0 h-8 w-8 rounded-full bg-gray-600 flex items-center justify-center"><UserIcon className="h-5 w-5" /></div>}
            </div>
          ))}
          {isLoading && (
             <div className="flex items-start gap-4">
               <div className="flex-shrink-0 h-8 w-8 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center"><BotIcon className="h-5 w-5" /></div>
               <div className="max-w-md p-4 rounded-xl bg-gray-700 text-gray-200 rounded-bl-none flex items-center">
                 <Spinner />
                 <span className="ml-2 text-sm text-gray-400">Thinking...</span>
               </div>
             </div>
          )}
          <div ref={messagesEndRef} />
        </div>
      </div>
       {error && <p className="p-4 text-center text-red-400">{error}</p>}
      <div className="p-4 border-t border-gray-700">
        {messages.length > 0 && (
          <div className="mb-3">
            <div className="flex justify-between items-center mb-1">
              <span className="text-xs font-medium text-gray-400">Conversation Context</span>
              <button onClick={handleClearChat} className="text-xs text-gray-400 hover:text-white flex items-center gap-1 transition">
                <TrashIcon className="h-3 w-3" />
                Clear
              </button>
            </div>
            <div className="w-full bg-gray-700 rounded-full h-1.5">
              <div
                className={`h-1.5 rounded-full transition-all duration-500 ${getProgressColor()}`}
                style={{ width: `${contextPercentage}%` }}
                role="progressbar"
                aria-valuenow={contextPercentage}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label="Conversation context usage"
              ></div>
            </div>
          </div>
        )}
        <form onSubmit={handleSubmit} className="flex items-center gap-4">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask anything..."
            className="flex-1 bg-gray-700 border border-gray-600 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
            disabled={isLoading}
          />
          <button
            type="submit"
            disabled={isLoading || !input.trim()}
            className="bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700 disabled:bg-gray-600 disabled:cursor-not-allowed transition flex items-center justify-center"
            aria-label="Send message"
          >
           {isLoading ? <Spinner /> : <SendIcon />}
          </button>
        </form>
      </div>
    </div>
  );
};

export default ChatBot;
