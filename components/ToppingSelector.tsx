
import React from 'react';
import type { ToppingOption } from '../types';

interface ToppingSelectorProps {
  options: ToppingOption[];
  selected: ToppingOption | null;
  onSelect: (option: ToppingOption | null) => void;
}

export const ToppingSelector: React.FC<ToppingSelectorProps> = ({ options, selected, onSelect }) => {
  return (
    <div className="grid grid-cols-3 md:grid-cols-4 gap-4">
      <button
        onClick={() => onSelect(null)}
        className={`p-3 border rounded-lg text-center flex flex-col items-center justify-center transition-all duration-200 aspect-square ${
          !selected
            ? 'bg-pink-500 text-white border-pink-500 shadow-md transform -translate-y-1'
            : 'bg-gray-50 text-gray-700 hover:bg-pink-100 hover:border-pink-300'
        }`}
      >
         <p className="font-semibold text-sm">None</p>
      </button>
      {options.map(option => (
        <button
          key={option.id}
          onClick={() => onSelect(option)}
          className={`p-3 border rounded-lg text-center flex flex-col items-center justify-center transition-all duration-200 aspect-square ${
            selected?.id === option.id
              ? 'bg-pink-500 text-white border-pink-500 shadow-md transform -translate-y-1'
              : 'bg-gray-50 text-gray-700 hover:bg-pink-100 hover:border-pink-300'
          }`}
        >
          <option.icon className="w-8 h-8 mb-2" />
          <p className="font-semibold text-xs text-center">{option.name}</p>
          {option.price > 0 && <p className="text-xs opacity-90 mt-1">+${option.price}</p>}
        </button>
      ))}
    </div>
  );
};
