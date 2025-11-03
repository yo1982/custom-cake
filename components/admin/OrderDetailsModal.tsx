import React from 'react';
import type { Order } from '../../types';
import { StatusBadge } from './StatusBadge';

interface OrderDetailsModalProps {
  order: Order;
  onClose: () => void;
}

export const OrderDetailsModal: React.FC<OrderDetailsModalProps> = ({ order, onClose }) => {
  return (
    <div 
        className="fixed inset-0 bg-black bg-opacity-60 z-50 flex justify-center items-center" 
        onClick={onClose}
        aria-modal="true"
        role="dialog"
    >
      <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-2xl m-4 max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
        <div className="flex justify-between items-center mb-6 border-b pb-4">
          <div>
            <h2 className="text-2xl font-bold text-gray-800">Order Details</h2>
            <p className="text-gray-500 font-mono">{order.id}</p>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-800 text-3xl" aria-label="Close modal">&times;</button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div>
                <h3 className="font-semibold text-gray-500 text-sm mb-1">Customer</h3>
                <p className="text-gray-800">{order.customerName}</p>
            </div>
            <div>
                <h3 className="font-semibold text-gray-500 text-sm mb-1">Order Date</h3>
                <p className="text-gray-800">{order.date}</p>
            </div>
            <div>
                <h3 className="font-semibold text-gray-500 text-sm mb-1">Status</h3>
                <StatusBadge status={order.status} />
            </div>
             <div>
                <h3 className="font-semibold text-gray-500 text-sm mb-1">Total</h3>
                <p className="text-gray-800 text-lg font-bold">${order.total.toFixed(2)}</p>
            </div>
        </div>
        
        <div>
            <h3 className="text-xl font-bold text-gray-800 mb-4 border-t pt-4">Items</h3>
            <div className="space-y-4">
                {order.items.map(item => (
                    <div key={item.id} className="bg-gray-50 p-4 rounded-lg">
                        <p className="font-bold text-gray-700 mb-2">Custom Cake - ${item.price.toFixed(2)}</p>
                        <ul className="text-sm text-gray-600 list-disc list-inside space-y-1">
                            <li><strong>Size:</strong> {item.config.size?.name}</li>
                            <li><strong>Flavor:</strong> {item.config.flavor?.name}</li>
                            {item.config.fillings.length > 0 && (
                                <li><strong>Fillings:</strong> {item.config.fillings.map(f => f.name).join(', ')}</li>
                            )}
                            <li><strong>Color:</strong> <span className="inline-block w-4 h-4 rounded-full border" style={{backgroundColor: item.config.color}}></span> {item.config.color}</li>
                             {item.config.topping && (
                                <li><strong>Topping:</strong> {item.config.topping.name}</li>
                            )}
                            {item.config.text && (
                                <li><strong>Text:</strong> "{item.config.text}"</li>
                            )}
                        </ul>
                    </div>
                ))}
            </div>
        </div>
      </div>
    </div>
  );
};
