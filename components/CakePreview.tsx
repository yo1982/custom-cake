
import React from 'react';
import type { CakeConfiguration } from '../types';

interface CakePreviewProps {
  config: CakeConfiguration;
}

export const CakePreview: React.FC<CakePreviewProps> = ({ config }) => {
  const { color, topping, text } = config;

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 flex flex-col items-center justify-center aspect-square">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">Your Creation</h2>
      <div className="relative w-full max-w-[250px] aspect-square">
        <svg viewBox="0 0 200 200" className="w-full h-full">
          {/* Cake Layers */}
          <ellipse cx="100" cy="140" rx="90" ry="40" fill={color} filter="url(#shadow)" />
          <rect x="10" y="60" width="180" height="80" fill={color} />
          <ellipse cx="100" cy="60" rx="90" ry="40" fill={color} stroke="#000000" strokeOpacity="0.1" strokeWidth="1" />
          <ellipse cx="100" cy="60" rx="88" ry="38" fill={color} />

          <defs>
            <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="5" stdDeviation="5" floodColor="#000" floodOpacity="0.2"/>
            </filter>
          </defs>
        </svg>

        {/* Topping */}
        {topping && (
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-[85%] w-1/2 h-1/2 text-pink-700">
            <topping.icon className="w-full h-full" />
          </div>
        )}

        {/* Text on Cake */}
        {text && (
          <div className="absolute bottom-[45%] w-full flex justify-center items-center">
            <p className="text-center font-serif text-white text-lg" style={{ textShadow: '1px 1px 2px rgba(0,0,0,0.5)' }}>
              {text}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
