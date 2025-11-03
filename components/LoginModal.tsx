import React from 'react';
import type { User } from '../types';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLogin: (user: User) => void;
}

export const LoginModal: React.FC<LoginModalProps> = ({ isOpen, onClose, onLogin }) => {
  if (!isOpen) return null;

  const handleMockLogin = () => {
    onLogin({ name: 'Jane Doe', email: 'jane.doe@example.com' });
  };

  return (
    <div 
        className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center" 
        onClick={onClose}
        aria-modal="true"
        role="dialog"
    >
      <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-md m-4" onClick={e => e.stopPropagation()}>
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-800">Login or Sign Up</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-800 text-2xl" aria-label="Close modal">&times;</button>
        </div>
        <p className="text-gray-600 mb-6">To proceed with checkout and manage your orders, please log in.</p>
        
        {/* A real form would replace this div */}
        <div className="space-y-4">
            <p className="text-sm text-center text-gray-500">(Full login & sign-up functionality coming soon!)</p>
            <button 
                onClick={handleMockLogin}
                className="w-full bg-pink-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-pink-700 transition-transform transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-pink-300"
            >
                Continue as Jane Doe (Demo)
            </button>
        </div>
      </div>
    </div>
  );
};
