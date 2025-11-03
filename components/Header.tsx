import React from 'react';
import type { User } from '../types';
import { CartIcon } from './icons/CartIcon';

interface HeaderProps {
  cartCount: number;
  user: User | null;
  onLoginClick: () => void;
  onAdminLoginClick: () => void;
  onLogoutClick: () => void;
}

export const Header: React.FC<HeaderProps> = ({ cartCount, user, onLoginClick, onAdminLoginClick, onLogoutClick }) => {
  return (
    <header className="w-full bg-white/80 backdrop-blur-sm sticky top-0 z-10 border-b border-pink-100">
      <div className="w-full max-w-7xl mx-auto flex justify-between items-center p-4">
        <div className="text-2xl font-bold text-pink-800">Lola's Cakes</div>
        <nav className="flex items-center gap-6">
          <div className="relative">
            <CartIcon className="w-8 h-8 text-gray-700" />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-pink-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center animate-pulse">
                {cartCount}
              </span>
            )}
          </div>
          {user ? (
            <div className="flex items-center gap-4">
              <span className="text-gray-700 hidden sm:inline">Hi, {user.name.split(' ')[0]}!</span>
              {user.isAdmin ? (
                <button 
                  onClick={() => window.location.reload()} // Simple way to switch to admin panel view
                  className="font-semibold text-purple-600 hover:text-purple-800 transition"
                >
                  Admin Panel
                </button>
              ) : (
                <button 
                  onClick={() => alert('Dashboard/My Account page coming soon!')}
                  className="font-semibold text-pink-600 hover:text-pink-800 transition"
                >
                  My Account
                </button>
              )}
              <button 
                onClick={onLogoutClick}
                className="font-semibold text-gray-600 hover:text-gray-800 transition"
              >
                Logout
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-4">
               <button 
                onClick={onAdminLoginClick}
                className="font-semibold text-purple-600 hover:text-purple-800 transition"
              >
                Admin Login
              </button>
              <button 
                onClick={onLoginClick}
                className="font-semibold text-pink-600 hover:text-pink-800 transition"
              >
                Login
              </button>
            </div>
          )}
        </nav>
      </div>
    </header>
  );
};