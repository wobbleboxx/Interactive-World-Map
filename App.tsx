
import React from 'react';
import WorldMap from './components/WorldMap';

const App: React.FC = () => {
  return (
    <main className="bg-gray-900 text-white min-h-screen w-full flex flex-col items-center justify-center p-4 antialiased">
      <header className="text-center mb-8">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-teal-300 to-blue-400">
          Interactive World Map
        </h1>
        <p className="text-lg text-gray-400 mt-2">
          Hover to see country names, click to select.
        </p>
      </header>
      <div className="w-full max-w-7xl aspect-video bg-gray-800/50 rounded-lg shadow-2xl overflow-hidden border border-gray-700">
        <WorldMap />
      </div>
      <footer className="mt-8 text-center text-gray-500 text-sm">
        <p>Map data from Natural Earth. Built with React, D3, and Tailwind CSS.</p>
      </footer>
    </main>
  );
};

export default App;
