import React, { useState, useCallback, useMemo } from 'react';
import type { CakeConfiguration, FillingOption, User, CartItem, Order } from './types';
import { SIZES, FLAVORS, FILLINGS, PRESET_COLORS, TOPPINGS, MAX_FILLINGS } from './constants';
import { CakePreview } from './components/CakePreview';
import { CustomizationPanel } from './components/CustomizationPanel';
import { Summary } from './components/Summary';
import { Header } from './components/Header';
import { LoginModal } from './components/LoginModal';
import { AdminLoginModal } from './components/AdminLoginModal';
import { AdminPanel } from './components/admin/AdminPanel';

// Mock Data
const MOCK_ORDERS: Order[] = [
    { id: 'ORD-001', customerName: 'John Smith', date: '2024-07-21', total: 85.00, status: 'Completed', items: [{id: 'c1', price: 85, config: { size: SIZES[2], flavor: FLAVORS[1], fillings: [FILLINGS[1]], color: '#ADD8E6', topping: TOPPINGS[4], text: 'Congratulations!', imagePreviewUrl: null }}] },
    { id: 'ORD-002', customerName: 'Emily Jones', date: '2024-07-21', total: 112.00, status: 'Shipped', items: [{id: 'c2', price: 112, config: { size: SIZES[3], flavor: FLAVORS[2], fillings: [FILLINGS[0], FILLINGS[2]], color: '#FFFFE0', topping: TOPPINGS[1], text: 'Happy B-Day', imagePreviewUrl: null }}] },
    { id: 'ORD-003', customerName: 'Michael Brown', date: '2024-07-20', total: 65.00, status: 'Pending', items: [{id: 'c3', price: 65, config: { size: SIZES[1], flavor: FLAVORS[3], fillings: [], color: '#90EE90', topping: null, text: '', imagePreviewUrl: null }}] },
    { id: 'ORD-004', customerName: 'Sarah Davis', date: '2024-07-20', total: 95.00, status: 'Completed', items: [{id: 'c4', price: 95, config: { size: SIZES[2], flavor: FLAVORS[0], fillings: [FILLINGS[3]], color: '#FFC0CB', topping: TOPPINGS[2], text: 'Best Wishes', imagePreviewUrl: null }}] },
    { id: 'ORD-005', customerName: 'David Wilson', date: '2024-07-19', total: 72.00, status: 'Pending', items: [{id: 'c5', price: 72, config: { size: SIZES[1], flavor: FLAVORS[1], fillings: [FILLINGS[1]], color: '#E6E6FA', topping: TOPPINGS[0], text: 'Get Well Soon', imagePreviewUrl: null }}] },
    { id: 'ORD-006', customerName: 'Laura Martinez', date: '2024-07-18', total: 142.00, status: 'Shipped', items: [{id: 'c6', price: 142, config: { size: SIZES[3], flavor: FLAVORS[2], fillings: [FILLINGS[0], FILLINGS[3]], color: '#FFFFFF', topping: TOPPINGS[5], text: 'Welcome Home!', imagePreviewUrl: null }}] },
    { id: 'ORD-007', customerName: 'James Taylor', date: '2024-07-17', total: 50.00, status: 'Completed', items: [{id: 'c7', price: 50, config: { size: SIZES[1], flavor: FLAVORS[0], fillings: [], color: '#ADD8E6', topping: null, text: '', imagePreviewUrl: null }}] },
];


function App() {
  const [cakeConfig, setCakeConfig] = useState<CakeConfiguration>({
    size: SIZES[1],
    flavor: FLAVORS[0],
    fillings: [],
    color: '#FFC0CB',
    topping: null,
    text: '',
    imagePreviewUrl: null,
  });

  const [activeStep, setActiveStep] = useState<string>('size');
  
  const [cart, setCart] = useState<CartItem[]>([]);
  const [user, setUser] = useState<User | null>(null);
  const [isLoginModalOpen, setLoginModalOpen] = useState(false);
  const [isAdminLoginModalOpen, setAdminLoginModalOpen] = useState(false);
  
  const [orders, setOrders] = useState<Order[]>(MOCK_ORDERS);

  const handleUpdate = useCallback(<K extends keyof CakeConfiguration>(key: K, value: CakeConfiguration[K]) => {
    setCakeConfig(prev => ({ ...prev, [key]: value }));
  }, []);
  
  const handleFillingChange = useCallback((filling: FillingOption) => {
    setCakeConfig(prev => {
      const isSelected = prev.fillings.some(f => f.id === filling.id);
      let newFillings;
      if (isSelected) {
        newFillings = prev.fillings.filter(f => f.id !== filling.id);
      } else if (prev.fillings.length < MAX_FILLINGS) {
        newFillings = [...prev.fillings, filling];
      } else {
        newFillings = prev.fillings;
      }
      return { ...prev, fillings: newFillings };
    });
  }, []);

  const handleImageUpload = useCallback((file: File | null) => {
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        handleUpdate('imagePreviewUrl', reader.result as string);
      };
      reader.readAsDataURL(file);
    } else {
      handleUpdate('imagePreviewUrl', null);
    }
  }, [handleUpdate]);

  const totalPrice = useMemo(() => {
    let total = 0;
    if (cakeConfig.size) total += cakeConfig.size.price;
    if (cakeConfig.flavor) total += cakeConfig.flavor.price;
    if (cakeConfig.topping) total += cakeConfig.topping.price;
    total += cakeConfig.fillings.reduce((sum, filling) => sum + filling.price, 0);
    return total;
  }, [cakeConfig]);

  const handleAddToCart = useCallback(() => {
    const newItem: CartItem = {
      id: new Date().toISOString(), // simple unique id
      config: cakeConfig,
      price: totalPrice,
    };
    setCart(prevCart => [...prevCart, newItem]);
    alert(`${cakeConfig.size?.name || 'Cake'} added to cart!`);
  }, [cakeConfig, totalPrice]);

  const handleLogin = useCallback((loggedInUser: User) => {
    setUser(loggedInUser);
    setLoginModalOpen(false);
  }, []);

  const handleAdminLogin = useCallback((adminUser: User) => {
    setUser(adminUser);
    setAdminLoginModalOpen(false);
  }, []);

  const handleLogout = useCallback(() => {
    setUser(null);
  }, []);
  
  const handleUpdateOrderStatus = useCallback((orderId: string, newStatus: Order['status']) => {
    setOrders(prevOrders => prevOrders.map(order => 
      order.id === orderId ? { ...order, status: newStatus } : order
    ));
  }, []);
  
  if (user?.isAdmin) {
    return (
       <AdminPanel 
        user={user} 
        onLogout={handleLogout} 
        orders={orders}
        onUpdateOrderStatus={handleUpdateOrderStatus}
      />
    );
  }

  return (
    <div className="min-h-screen w-full flex flex-col items-center">
      <Header 
        cartCount={cart.length}
        user={user}
        onLoginClick={() => setLoginModalOpen(true)}
        onAdminLoginClick={() => setAdminLoginModalOpen(true)}
        onLogoutClick={handleLogout}
      />
      <div className="w-full flex flex-col items-center p-4 sm:p-6 lg:p-8 pt-0">
        <header className="w-full text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-pink-800">Design Your Dream Cake</h1>
          <p className="text-lg text-gray-600 mt-2">Customize every detail, and we'll bring it to life!</p>
        </header>
        <main className="w-full max-w-7xl grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <CustomizationPanel
              config={cakeConfig}
              onUpdate={handleUpdate}
              onFillingChange={handleFillingChange}
              onImageUpload={handleImageUpload}
              activeStep={activeStep}
              setActiveStep={setActiveStep}
            />
          </div>
          <div className="lg:col-span-1 relative">
            <div className="sticky top-8 space-y-8">
              <CakePreview config={cakeConfig} />
              <Summary config={cakeConfig} price={totalPrice} onAddToCart={handleAddToCart} />
            </div>
          </div>
        </main>
      </div>
      <LoginModal 
        isOpen={isLoginModalOpen}
        onClose={() => setLoginModalOpen(false)}
        onLogin={handleLogin}
      />
      <AdminLoginModal
        isOpen={isAdminLoginModalOpen}
        onClose={() => setAdminLoginModalOpen(false)}
        onLogin={handleAdminLogin}
      />
    </div>
  );
}

export default App;
