import React from 'react';
import type { User } from '../types';

interface AdminLoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLogin: (user: User) => void;
}

export const AdminLoginModal: React.FC<AdminLoginModalProps> = ({ isOpen, onClose, onLogin }) => {
  if (!isOpen) return null;

  const handleMockAdminLogin = () => {
    onLogin({ name: 'Admin User', email: 'admin@example.com', isAdmin: true });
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
          <h2 className="text-2xl font-bold text-gray-800">Administrator Login</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-800 text-2xl" aria-label="Close modal">&times;</button>
        </div>
        <p className="text-gray-600 mb-6">Please enter your administrator credentials to access the dashboard.</p>
        
        <div className="space-y-4">
            <p className="text-sm text-center text-gray-500">(This is a mock login for demonstration purposes)</p>
            <button 
                onClick={handleMockAdminLogin}
                className="w-full bg-purple-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-purple-700 transition-transform transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-purple-300"
            >
                Login as Admin
            </button>
        </div>
      </div>
    </div>
  );
};