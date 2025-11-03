import React from 'react';
import type { Order } from '../../types';
import { StatCard } from './StatCard';
import { RevenueIcon, OrdersIcon, CustomersIcon, PendingIcon } from '../icons/AdminIcons';
import { StatusBadge } from './StatusBadge';

interface DashboardProps {
    orders: Order[];
}

const SalesChart = () => {
    const data = [15, 25, 40, 30, 55, 60, 45]; // Mock sales data for the last 7 days
    const max = Math.max(...data);
    
    return (
        <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-xl font-semibold text-gray-700 mb-4">Weekly Sales</h3>
            <div className="flex items-end justify-between h-48">
                {data.map((value, i) => (
                    <div key={i} className="w-full text-center flex flex-col items-center justify-end">
                        <div 
                            className="w-1/2 bg-purple-500 rounded-t-md"
                            style={{ height: `${(value / max) * 100}%` }}
                        />
                        <span className="text-xs text-gray-500 mt-2">Day {i + 1}</span>
                    </div>
                ))}
            </div>
        </div>
    );
};

export const Dashboard: React.FC<DashboardProps> = ({ orders }) => {
    const totalRevenue = orders.reduce((sum, order) => sum + order.total, 0);
    const pendingOrders = orders.filter(o => o.status === 'Pending').length;

    return (
        <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard icon={<RevenueIcon />} title="Total Revenue" value={`$${totalRevenue.toFixed(2)}`} />
                <StatCard icon={<OrdersIcon />} title="Total Orders" value={orders.length.toString()} />
                <StatCard icon={<CustomersIcon />} title="New Customers" value="12" />
                <StatCard icon={<PendingIcon />} title="Pending Orders" value={pendingOrders.toString()} />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 bg-white p-6 rounded-lg shadow">
                    <h3 className="text-xl font-semibold text-gray-700 mb-4">Recent Orders</h3>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="border-b text-gray-500">
                                    <th className="py-2 px-3">Order ID</th>
                                    <th className="py-2 px-3">Customer</th>
                                    <th className="py-2 px-3">Date</th>
                                    <th className="py-2 px-3">Total</th>
                                    <th className="py-2 px-3">Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                {orders.slice(0, 5).map(order => (
                                    <tr key={order.id} className="border-b last:border-0 hover:bg-gray-50">
                                        <td className="py-3 px-3 font-medium text-gray-700">{order.id}</td>
                                        <td className="py-3 px-3 text-gray-600">{order.customerName}</td>
                                        <td className="py-3 px-3 text-gray-600">{order.date}</td>
                                        <td className="py-3 px-3 text-gray-600">${order.total.toFixed(2)}</td>
                                        <td className="py-3 px-3"><StatusBadge status={order.status} /></td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
                 <div className="lg:col-span-1">
                    <SalesChart />
                 </div>
            </div>
        </div>
    );
};
