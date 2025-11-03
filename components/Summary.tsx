import React from 'react';
import type { CakeConfiguration } from '../types';

interface SummaryProps {
  config: CakeConfiguration;
  price: number;
  onAddToCart: () => void;
}

const SummaryRow: React.FC<{ label: string; value?: string | null; price?: number }> = ({ label, value, price }) => {
  if (!value) return null;
  return (
    <div className="flex justify-between items-center text-gray-600">
      <p>{label}</p>
      <div className="text-right">
        <p className="font-medium">{value}</p>
        {price && price > 0 ? <p className="text-xs text-gray-500">+${price.toFixed(2)}</p> : null}
      </div>
    </div>
  );
};

export const Summary: React.FC<SummaryProps> = ({ config, price, onAddToCart }) => {
  const { size, flavor, fillings, topping } = config;

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">
      <h2 className="text-2xl font-bold text-gray-800 border-b pb-3 mb-4">Order Summary</h2>
      <div className="space-y-3">
        <SummaryRow label="Size" value={size?.name} price={size?.price} />
        <SummaryRow label="Flavor" value={flavor?.name} price={flavor?.price} />
        {fillings.map(f => (
          <SummaryRow key={f.id} label="Filling" value={f.name} price={f.price} />
        ))}
        <SummaryRow label="Topping" value={topping?.name} price={topping?.price} />
      </div>
      <div className="mt-6 pt-4 border-t-2 border-dashed">
        <div className="flex justify-between items-center text-2xl font-bold text-pink-800">
          <p>Total:</p>
          <p>${price.toFixed(2)}</p>
        </div>
      </div>
       <button 
        onClick={onAddToCart}
        className="mt-6 w-full bg-pink-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-pink-700 transition-transform transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-pink-300">
        Add to Cart
      </button>
    </div>
  );
};
