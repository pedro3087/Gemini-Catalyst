import React from 'react';
import type { AppView } from '../types';
// Fix: Removed unused and non-existent PaperAirplaneIcon import.
import { SparklesIcon, ChatBubbleLeftRightIcon, PhotoIcon } from './common/Icon';

interface LayoutProps {
  children: React.ReactNode;
  currentView: AppView;
  setCurrentView: (view: AppView) => void;
}

const Layout: React.FC<LayoutProps> = ({ children, currentView, setCurrentView }) => {
  const navItems: { id: AppView; name: string; icon: React.ReactNode }[] = [
    { id: 'campaign', name: 'Campaign Generator', icon: <SparklesIcon /> },
    { id: 'image', name: 'Image Generator', icon: <PhotoIcon /> },
    { id: 'chat', name: 'Chat Bot', icon: <ChatBubbleLeftRightIcon /> },
  ];

  return (
    <div className="min-h-screen flex flex-col items-center p-4 bg-gray-900 text-gray-100">
      <div className="w-full max-w-4xl flex flex-col h-full">
        <header className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-600">
            Gemini Catalyst
          </h1>
          <p className="text-gray-400 mt-2">Igniting Your Creative Workflow with AI</p>
        </header>

        <nav className="mb-8">
          <ul className="flex justify-center border-b border-gray-700">
            {navItems.map((item) => (
              <li key={item.id} className="-mb-px">
                <button
                  onClick={() => setCurrentView(item.id)}
                  className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-colors duration-200 ease-in-out ${
                    currentView === item.id
                      ? 'border-blue-500 text-blue-400'
                      : 'border-transparent text-gray-400 hover:text-white hover:border-gray-500'
                  }`}
                >
                  {item.icon}
                  {item.name}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <main className="flex-grow">
          {children}
        </main>
      </div>
    </div>
  );
};

export default Layout;