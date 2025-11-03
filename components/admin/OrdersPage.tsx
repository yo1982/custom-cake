import React, { useState, useMemo } from 'react';
import type { Order } from '../../types';
import { StatusBadge } from './StatusBadge';
import { OrderDetailsModal } from './OrderDetailsModal';
import { SortIcon, ViewIcon } from '../icons/AdminIcons';

interface OrdersPageProps {
  orders: Order[];
  onUpdateStatus: (orderId: string, newStatus: Order['status']) => void;
}

type SortKey = 'id' | 'date' | 'total';
type SortDirection = 'asc' | 'desc';

export const OrdersPage: React.FC<OrdersPageProps> = ({ orders, onUpdateStatus }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<Order['status'] | 'all'>('all');
  const [sortConfig, setSortConfig] = useState<{ key: SortKey; direction: SortDirection } | null>({ key: 'date', direction: 'desc' });
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  const sortedAndFilteredOrders = useMemo(() => {
    let filteredOrders = orders.filter(order => {
      const matchesSearch = order.id.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            order.customerName.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus = statusFilter === 'all' || order.status === statusFilter;
      return matchesSearch && matchesStatus;
    });

    if (sortConfig !== null) {
      filteredOrders.sort((a, b) => {
        if (a[sortConfig.key] < b[sortConfig.key]) {
          return sortConfig.direction === 'asc' ? -1 : 1;
        }
        if (a[sortConfig.key] > b[sortConfig.key]) {
          return sortConfig.direction === 'asc' ? 1 : -1;
        }
        return 0;
      });
    }
    return filteredOrders;
  }, [orders, searchTerm, statusFilter, sortConfig]);

  const requestSort = (key: SortKey) => {
    let direction: SortDirection = 'asc';
    if (sortConfig && sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };
  
  const getSortDirectionFor = (key: SortKey) => {
    if (!sortConfig || sortConfig.key !== key) return null;
    return sortConfig.direction;
  }

  return (
    <div className="bg-white p-6 rounded-lg shadow space-y-6">
      <div className="flex flex-col md:flex-row gap-4 justify-between">
        <input
          type="text"
          placeholder="Search by Order ID or Customer..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full md:w-1/3 p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-400 focus:border-transparent"
        />
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value as Order['status'] | 'all')}
          className="w-full md:w-auto p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-400 focus:border-transparent"
        >
          <option value="all">All Statuses</option>
          <option value="Pending">Pending</option>
          <option value="Shipped">Shipped</option>
          <option value="Completed">Completed</option>
        </select>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b text-gray-500">
              <th className="py-2 px-3 cursor-pointer" onClick={() => requestSort('id')}>
                <div className="flex items-center gap-1">Order ID <SortIcon direction={getSortDirectionFor('id')} /></div>
              </th>
              <th className="py-2 px-3">Customer</th>
              <th className="py-2 px-3 cursor-pointer" onClick={() => requestSort('date')}>
                <div className="flex items-center gap-1">Date <SortIcon direction={getSortDirectionFor('date')} /></div>
              </th>
              <th className="py-2 px-3 cursor-pointer" onClick={() => requestSort('total')}>
                <div className="flex items-center gap-1">Total <SortIcon direction={getSortDirectionFor('total')} /></div>
              </th>
              <th className="py-2 px-3">Status</th>
              <th className="py-2 px-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {sortedAndFilteredOrders.map(order => (
              <tr key={order.id} className="border-b last:border-0 hover:bg-gray-50">
                <td className="py-3 px-3 font-medium text-gray-700">{order.id}</td>
                <td className="py-3 px-3 text-gray-600">{order.customerName}</td>
                <td className="py-3 px-3 text-gray-600">{order.date}</td>
                <td className="py-3 px-3 text-gray-600">${order.total.toFixed(2)}</td>
                <td className="py-3 px-3">
                   <select 
                      value={order.status}
                      onChange={(e) => onUpdateStatus(order.id, e.target.value as Order['status'])}
                      className="p-1 border border-gray-300 rounded text-xs"
                      onClick={e => e.stopPropagation()}
                   >
                     <option value="Pending">Pending</option>
                     <option value="Shipped">Shipped</option>
                     <option value="Completed">Completed</option>
                   </select>
                </td>
                <td className="py-3 px-3">
                  <button onClick={() => setSelectedOrder(order)} className="text-purple-600 hover:text-purple-800">
                    <ViewIcon className="w-5 h-5" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {selectedOrder && (
        <OrderDetailsModal 
          order={selectedOrder} 
          onClose={() => setSelectedOrder(null)} 
        />
      )}
    </div>
  );
};
