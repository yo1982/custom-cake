import React from 'react';
import { DashboardIcon, OrdersIcon, CustomersIcon, SettingsIcon } from '../icons/AdminIcons';

interface NavLinkProps {
  icon: React.ReactNode;
  label: string;
  pageId: string;
  activePage: string;
  onClick: (pageId: string) => void;
}

const NavLink: React.FC<NavLinkProps> = ({ icon, label, pageId, activePage, onClick }) => (
  <button
    onClick={() => onClick(pageId)}
    className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors w-full text-left ${
      activePage === pageId ? 'bg-purple-600 text-white' : 'text-gray-300 hover:bg-purple-800 hover:text-white'
    }`}
  >
    {icon}
    <span className="font-medium">{label}</span>
  </button>
);

interface SidebarProps {
    activePage: string;
    setActivePage: (page: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activePage, setActivePage }) => {
  return (
    <aside className="w-64 bg-gray-900 text-white p-6 flex flex-col flex-shrink-0">
      <div className="text-3xl font-bold text-white mb-10">Lola's Cakes</div>
      <nav className="flex flex-col gap-4">
        <NavLink icon={<DashboardIcon className="w-6 h-6" />} label="Dashboard" pageId="dashboard" activePage={activePage} onClick={setActivePage} />
        <NavLink icon={<OrdersIcon className="w-6 h-6" />} label="Orders" pageId="orders" activePage={activePage} onClick={setActivePage} />
        <NavLink icon={<CustomersIcon className="w-6 h-6" />} label="Customers" pageId="customers" activePage={activePage} onClick={setActivePage} />
        <NavLink icon={<SettingsIcon className="w-6 h-6" />} label="Settings" pageId="settings" activePage={activePage} onClick={setActivePage} />
      </nav>
      <div className="mt-auto text-center text-gray-500 text-sm">
        <p>&copy; 2024 Lola's Cakes</p>
      </div>
    </aside>
  );
};
