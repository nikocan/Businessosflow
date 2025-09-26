import React, { useState, useCallback, useMemo } from 'react';
import BusinessOS from './components/BusinessOS';
import B2BPortal from './components/b2b/B2BPortal';
// FIX: Imported StockMovementType to use its enum values.
import { Product, Order, StockMovement, Warehouse, Bayi, CariHareket, StockMovementType, Invoice, Supplier, ApiKey, Notification } from './types';
import { mockProducts, mockOrders, mockStockMovements, mockWarehouses, mockBayiler, mockCariHareketler, mockInvoices, mockSuppliers, mockApiKeys } from './data/mockData';

// --- Login Component Definition ---
interface LoginProps {
    onLogin: () => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setError('');

        if (email.toLowerCase() === 'admin@businessos.com' && password === 'password123') {
            onLogin();
        } else {
            setError('E-posta veya şifre hatalı.');
        }
    };
    
    const handleDemoLogin = () => {
        setEmail('admin@businessos.com');
        setPassword('password123');
        // A small delay to show the filled fields before logging in
        setTimeout(() => {
            onLogin();
        }, 200);
    };

    return (
        <div className="min-h-screen flex items-center justify-center p-4">
            <div className="w-full max-w-md">
                <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl p-8 animate-modal-pop-in">
                    <div className="text-center mb-8">
                         <div className="inline-flex items-center justify-center gap-2 mb-4">
                             <div className="bg-blue-600 p-2 rounded-lg shadow-md">
                                <span className="font-bold text-white text-lg">BO</span>
                            </div>
                            <h1 className="text-2xl font-bold text-slate-800">BusinessOS</h1>
                         </div>
                        <p className="text-slate-500 mt-2">Yönetim paneline devam etmek için giriş yapın.</p>
                    </div>
                    
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-1">E-posta Adresi</label>
                            <input
                                id="email"
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                                placeholder="admin@businessos.com"
                                className="w-full bg-white border border-slate-300 rounded-md p-3 text-sm text-slate-700 focus:ring-sky-500 focus:border-sky-500 transition"
                            />
                        </div>
                         <div>
                            <label htmlFor="password" className="block text-sm font-medium text-slate-700 mb-1">Şifre</label>
                            <input
                                id="password"
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                                placeholder="••••••••"
                                className="w-full bg-white border border-slate-300 rounded-md p-3 text-sm text-slate-700 focus:ring-sky-500 focus:border-sky-500 transition"
                            />
                        </div>

                        {error && <p className="text-red-500 text-sm text-center">{error}</p>}

                        <div className="space-y-3 pt-2">
                            <button
                                type="submit"
                                className="w-full bg-sky-600 text-white font-semibold py-3 px-4 rounded-md hover:bg-sky-700 transition-all duration-150 shadow-md hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sky-500"
                            >
                                Giriş Yap
                            </button>
                             <button
                                type="button"
                                onClick={handleDemoLogin}
                                className="w-full bg-white border border-slate-300 text-slate-700 font-semibold py-3 px-4 rounded-md hover:bg-slate-50 transition-all duration-150"
                            >
                                Demo Girişi Yap (Şifre: password123)
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};
// --- End of Login Component ---


type ActiveView = 'businessOS' | 'b2bPortal';

const App: React.FC = () => {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [activeView, setActiveView] = useState<ActiveView>('businessOS');
    
    // Centralized state for cross-module interaction (ERP integration)
    const [products, setProducts] = useState<Product[]>(mockProducts);
    const [orders, setOrders] = useState<Order[]>(mockOrders);
    const [stockMovements, setStockMovements] = useState<StockMovement[]>(mockStockMovements);
    const [warehouses, setWarehouses] = useState<Warehouse[]>(mockWarehouses);
    const [bayiler, setBayiler] = useState<Bayi[]>(mockBayiler);
    const [cariHareketler, setCariHareketler] = useState<CariHareket[]>(mockCariHareketler);
    const [invoices, setInvoices] = useState<Invoice[]>(mockInvoices);
    const [suppliers, setSuppliers] = useState<Supplier[]>(mockSuppliers);
    const [apiKeys, setApiKeys] = useState<ApiKey[]>(mockApiKeys);
    const [notifications, setNotifications] = useState<Notification[]>([]);

    const toggleView = () => {
        setActiveView(prev => prev === 'businessOS' ? 'b2bPortal' : 'businessOS');
    };

    const handleLogin = () => {
        setIsAuthenticated(true);
    };

    const handleLogout = () => {
        setIsAuthenticated(false);
        setActiveView('businessOS');
    };

    const handlePlaceB2BOrder = (newOrder: Order) => {
        // This function handles orders coming from the B2B portal
        // 1. Add the new order
        setOrders(prevOrders => [newOrder, ...prevOrders]);

        // 2. Update stock levels and check for low stock
        const updatedProducts = products.map(p => {
            const orderItem = newOrder.items.find(item => item.id === p.id);
            if (orderItem) {
                const newStock = p.stock - orderItem.quantity;
                if (newStock < p.minStockLevel && p.stock >= p.minStockLevel) {
                    const newNotification: Notification = {
                        id: `notif-${p.id}-${Date.now()}`,
                        message: `"${p.name}" ürününde stok azaldı! Kalan: ${newStock}`,
                        read: false,
                        timestamp: new Date().toISOString(),
                    };
                    setNotifications(prev => [newNotification, ...prev]);
                }
                return { ...p, stock: newStock };
            }
            return p;
        });
        setProducts(updatedProducts);
        
        // 3. Create stock movement records
        const newMovements: StockMovement[] = newOrder.items.map(item => ({
            id: `SM-B2B-${newOrder.id}-${item.id}`,
            productId: item.id,
            date: new Date().toISOString().split('T')[0],
            // FIX: Used StockMovementType.Out enum instead of a hardcoded string to match the type definition.
            type: StockMovementType.Out,
            quantity: item.quantity,
            reason: `B2B Sipariş (ID: ${newOrder.id})`,
            user: 'B2B Portal',
        }));
        setStockMovements(prev => [...newMovements, ...prev]);

        // 4. Update dealer balance
        setBayiler(prevBayiler => prevBayiler.map(bayi => {
            if (bayi.id === newOrder.bayiId) {
                return { ...bayi, bakiye: bayi.bakiye - newOrder.total };
            }
            return bayi;
        }));
    };

    if (!isAuthenticated) {
        return <Login onLogin={handleLogin} />;
    }

    if (activeView === 'b2bPortal') {
        return <B2BPortal 
            toggleView={toggleView} 
            products={products}
            bayiler={bayiler}
            onPlaceOrder={handlePlaceB2BOrder}
        />;
    }

    return (
        <BusinessOS 
            products={products}
            setProducts={setProducts}
            orders={orders}
            setOrders={setOrders}
            stockMovements={stockMovements}
            setStockMovements={setStockMovements}
            warehouses={warehouses}
            setWarehouses={setWarehouses}
            bayiler={bayiler}
            setBayiler={setBayiler}
            cariHareketler={cariHareketler}
            setCariHareketler={setCariHareketler}
            invoices={invoices}
            setInvoices={setInvoices}
            suppliers={suppliers}
            setSuppliers={setSuppliers}
            apiKeys={apiKeys}
            setApiKeys={setApiKeys}
            notifications={notifications}
            setNotifications={setNotifications}
            toggleView={toggleView}
            onLogout={handleLogout}
        />
    );
};

export default App;
