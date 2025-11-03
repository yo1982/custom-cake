import React, { useState } from 'react';
import type { User, Order } from '../../types';
import { Sidebar } from './Sidebar';
import { Dashboard } from './Dashboard';
import { OrdersPage } from './OrdersPage';

interface AdminPanelProps {
  user: User;
  onLogout: () => void;
  orders: Order[];
  onUpdateOrderStatus: (orderId: string, newStatus: Order['status']) => void;
}

export const AdminPanel: React.FC<AdminPanelProps> = ({ user, onLogout, orders, onUpdateOrderStatus }) => {
  const [activePage, setActivePage] = useState('dashboard');

  const renderContent = () => {
    switch (activePage) {
      case 'dashboard':
        return <Dashboard orders={orders} />;
      case 'orders':
        return <OrdersPage orders={orders} onUpdateStatus={onUpdateOrderStatus} />;
      default:
        return <Dashboard orders={orders} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex">
      <Sidebar activePage={activePage} setActivePage={setActivePage} />
      <main className="flex-1 p-8 overflow-x-hidden">
        <header className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800">
            {activePage === 'dashboard' ? 'Admin Dashboard' : 'Manage Orders'}
          </h1>
          <div className="flex items-center gap-4">
            <span className="text-gray-600">Welcome, {user.name}</span>
            <button
              onClick={onLogout}
              className="font-semibold text-purple-600 hover:text-purple-800 transition"
            >
              Logout
            </button>
          </div>
        </header>
        {renderContent()}
      </main>
    </div>
  );
};
