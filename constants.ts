
import type { SizeOption, FlavorOption, FillingOption, ToppingOption } from './types';
import { BowIcon, FlowerIcon, StarsIcon, BalloonsIcon, ClassicIcon, KidsThemeIcon } from './components/icons/ToppingIcons';

export const SIZES: SizeOption[] = [
  { id: 'mini', name: 'Mini (4")', price: 30 },
  { id: 'small', name: 'Small (6")', price: 50 },
  { id: 'medium', name: 'Medium (8")', price: 75 },
  { id: 'large', name: 'Large (10")', price: 100 },
];

export const FLAVORS: FlavorOption[] = [
  { id: 'vanilla', name: 'Classic Vanilla', price: 0 },
  { id: 'chocolate', name: 'Rich Chocolate', price: 5 },
  { id: 'red_velvet', name: 'Red Velvet', price: 7 },
  { id: 'lemon', name: 'Zesty Lemon', price: 5 },
];

export const FILLINGS: FillingOption[] = [
  { id: 'strawberry_jam', name: 'Strawberry Jam', price: 8 },
  { id: 'fudge', name: 'Chocolate Fudge', price: 10 },
  { id: 'caramel', name: 'Salted Caramel', price: 10 },
  { id: 'cream_cheese', name: 'Cream Cheese', price: 8 },
];

export const PRESET_COLORS: string[] = [
  '#FFFFFF', '#FFC0CB', '#ADD8E6', '#90EE90', '#FFFFE0', '#E6E6FA'
];

export const TOPPINGS: ToppingOption[] = [
  { id: 'bow', name: 'Elegant Bow', price: 15, icon: BowIcon },
  { id: 'flower', name: 'Floral Garden', price: 20, icon: FlowerIcon },
  { id: 'stars', name: 'Golden Stars', price: 12, icon: StarsIcon },
  { id: 'balloons', name: 'Party Balloons', price: 18, icon: BalloonsIcon },
  { id: 'classic', name: 'Classic Swirls', price: 10, icon: ClassicIcon },
  { id: 'kids', name: 'Dino Adventure', price: 22, icon: KidsThemeIcon },
];

export const MAX_FILLINGS = 2;
