
import React from 'react';
import type { Option } from '../types';

interface OptionSelectorProps<T extends Option> {
  options: T[];
  selected: T | T[] | null;
  onSelect: (option: T) => void;
  multiSelect?: boolean;
}

export const OptionSelector = <T extends Option,>({ options, selected, onSelect, multiSelect = false }: OptionSelectorProps<T>) => {
  const isSelected = (option: T) => {
    if (multiSelect && Array.isArray(selected)) {
      return selected.some(s => s.id === option.id);
    }
    return selected ? (selected as T).id === option.id : false;
  };

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
      {options.map(option => (
        <button
          key={option.id}
          onClick={() => onSelect(option)}
          className={`p-4 border rounded-lg text-center transition-all duration-200 ${
            isSelected(option)
              ? 'bg-pink-500 text-white border-pink-500 shadow-md transform -translate-y-1'
              : 'bg-gray-50 text-gray-700 hover:bg-pink-100 hover:border-pink-300'
          }`}
        >
          <p className="font-semibold">{option.name}</p>
          {option.price > 0 && <p className="text-sm opacity-90">+${option.price}</p>}
        </button>
      ))}
    </div>
  );
};
