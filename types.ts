import type { ComponentType } from 'react';

export interface Option {
  id: string;
  name: string;
  price: number;
}

export interface SizeOption extends Option {}
export interface FlavorOption extends Option {}
export interface FillingOption extends Option {}
export interface ToppingOption extends Option {
  icon: ComponentType<{ className?: string }>;
}

export interface CakeConfiguration {
  size: SizeOption | null;
  flavor: FlavorOption | null;
  fillings: FillingOption[];
  color: string;
  topping: ToppingOption | null;
  text: string;
  imagePreviewUrl: string | null;
}

export interface CartItem {
  id: string;
  config: CakeConfiguration;
  price: number;
}

export interface User {
  name: string;
  email: string;
  isAdmin?: boolean;
}

export interface Order {
  id: string;
  customerName: string;
  date: string;
  total: number;
  status: 'Pending' | 'Completed' | 'Shipped';
  items: CartItem[];
}