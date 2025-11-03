import React from 'react';
import type { Order } from '../../types';

interface StatusBadgeProps {
    status: Order['status'];
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status }) => {
    const baseClasses = "px-2 py-1 text-xs font-semibold rounded-full capitalize";
    const statusClasses = {
        Pending: "bg-yellow-100 text-yellow-800",
        Completed: "bg-green-100 text-green-800",
        Shipped: "bg-blue-100 text-blue-800",
    };
    return <span className={`${baseClasses} ${statusClasses[status]}`}>{status}</span>;
}
