import React, { useState, useCallback, useMemo, useRef } from 'react';
import Sidebar from './Sidebar';
import HomeScreen from './home/HomeScreen';
import Dashboard from './pages/Dashboard';
import Orders from './pages/Orders';
import Campaigns from './pages/Campaigns';
import Bayilik from './pages/Bayilik';
import Analytics from './pages/Analytics';
import Products from './pages/Products';
import Personel from './pages/Personel';
import Muhasebe from './pages/Muhasebe';
import Ayarlar from './pages/Ayarlar';
import SocialMedia from './pages/SocialMedia';
import Marketplace from './pages/Marketplace';
import Workflow from './pages/Workflow';
import { Page, Product, Order, StockMovement, Warehouse, Bayi, CariHareket, Invoice, Supplier, ApiKey, DraggableItem, Notification } from '../types';
import { navigationData } from '../data/navigationData';
import DrawingCanvas from './home/DrawingCanvas';
// FIX: Imported BellIcon to be used in the header for notifications.
import { BellIcon } from './common/Icons';

interface BusinessOSProps {
    products: Product[];
    setProducts: React.Dispatch<React.SetStateAction<Product[]>>;
    orders: Order[];
    setOrders: React.Dispatch<React.SetStateAction<Order[]>>;
    stockMovements: StockMovement[];
    setStockMovements: React.Dispatch<React.SetStateAction<StockMovement[]>>;
    warehouses: Warehouse[];
    setWarehouses: React.Dispatch<React.SetStateAction<Warehouse[]>>;
    bayiler: Bayi[];
    setBayiler: React.Dispatch<React.SetStateAction<Bayi[]>>;
    cariHareketler: CariHareket[];
    setCariHareketler: React.Dispatch<React.SetStateAction<CariHareket[]>>;
    invoices: Invoice[];
    setInvoices: React.Dispatch<React.SetStateAction<Invoice[]>>;
    suppliers: Supplier[];
    setSuppliers: React.Dispatch<React.SetStateAction<Supplier[]>>;
    apiKeys: ApiKey[];
    setApiKeys: React.Dispatch<React.SetStateAction<ApiKey[]>>;
    notifications: Notification[];
    setNotifications: React.Dispatch<React.SetStateAction<Notification[]>>;
    toggleView: () => void;
    onLogout: () => void;
}

// FIX: Corrected component definition to return JSX, resolving the 'void' return type error.
const BusinessOS: React.FC<BusinessOSProps> = (props) => {
    const { 
        products, setProducts, 
        orders, setOrders, 
        stockMovements, setStockMovements, 
        warehouses, setWarehouses, 
        bayiler, setBayiler, 
        cariHareketler, setCariHareketler,
        invoices, setInvoices,
        suppliers, setSuppliers,
        apiKeys, setApiKeys,
        notifications, setNotifications,
        toggleView,
        onLogout
    } = props;
    
    const [openApp, setOpenApp] = useState<Page | null>(null);
    const [isDrawingOpen, setIsDrawingOpen] = useState(false);
    const [showNotifications, setShowNotifications] = useState(false);
    
    const [draggableItems, setDraggableItems] = useState<DraggableItem[]>(() => 
        navigationData.map((module, index) => ({
            id: module.page,
            type: 'app',
            content: module.page,
            label: module.label,
            position: { x: (index % 4) * 140 + 20, y: Math.floor(index / 4) * 140 + 20 },
        }))
    );
    const newNotePositionRef = useRef({ x: 0, y: 0 });


    const handleUpdateItemPosition = (id: string, newPosition: { x: number; y: number }) => {
        setDraggableItems(prevItems =>
            prevItems.map(item => (item.id === id ? { ...item, position: newPosition } : item))
        );
    };
    
    const handleOpenDrawingCanvas = (e: React.MouseEvent) => {
        // Position the new note where the user clicked the pen
        const canvasRect = e.currentTarget.closest('.canvas-area')?.getBoundingClientRect();
        if (canvasRect) {
            newNotePositionRef.current = {
                x: e.clientX - canvasRect.left - 50, // Center the note on click
                y: e.clientY - canvasRect.top - 50
            };
        }
        setIsDrawingOpen(true);
    };

    const handleSaveDrawing = (imageData: string) => {
        const newNote: DraggableItem = {
            id: `note-${Date.now()}`,
            type: 'note',
            content: imageData,
            position: newNotePositionRef.current,
        };
        setDraggableItems(prev => [...prev, newNote]);
        setIsDrawingOpen(false);
    };

    const activeModule = useMemo(() => {
        return navigationData.find(module => module.page === openApp) || navigationData[0];
    }, [openApp]);

    const unreadCount = useMemo(() => notifications.filter(n => !n.read).length, [notifications]);
    
    const handleMarkAllAsRead = () => {
        setNotifications(prev => prev.map(n => ({ ...n, read: true })));
    };

    const renderPage = () => {
        if (!openApp) return null;
        switch (openApp) {
            case 'dashboard': return <Dashboard />;
            case 'orders': return <Orders orders={orders} setOrders={setOrders} products={products} setProducts={setProducts} setStockMovements={setStockMovements} setNotifications={setNotifications} />;
            case 'products': return <Products products={products} setProducts={setProducts} stockMovements={stockMovements} setStockMovements={setStockMovements} warehouses={warehouses} setNotifications={setNotifications} />;
            case 'campaigns': return <Campaigns />;
            case 'bayilik': return <Bayilik bayiler={bayiler} setBayiler={setBayiler} cariHareketler={cariHareketler} setCariHareketler={setCariHareketler} orders={orders} products={products} />;
            case 'analytics': return <Analytics />;
            case 'personel': return <Personel />;
            case 'muhasebe': return <Muhasebe invoices={invoices} setInvoices={setInvoices} bayiler={bayiler} setBayiler={setBayiler} cariHareketler={cariHareketler} setCariHareketler={setCariHareketler} products={products} suppliers={suppliers} />;
            case 'ayarlar': return <Ayarlar warehouses={warehouses} setWarehouses={setWarehouses} products={products} apiKeys={apiKeys} setApiKeys={setApiKeys} />;
            case 'socialmedia': return <SocialMedia />;
            case 'marketplace': return <Marketplace />;
            case 'workflow': return <Workflow />;
            case 'sagrim':
            case 'yardim':
            case 'yeni':
                 return <div className="text-center p-8 bg-white rounded-lg shadow-md">
                    <h2 className="text-2xl font-bold mb-2">{activeModule.label}</h2>
                    <p>Bu modül henüz oluşturulmadı.</p>
                </div>;
            default: return null;
        }
    };
    
    return (
      <div className="relative h-screen w-screen overflow-hidden">
        {openApp ? (
          <div className="flex h-full bg-slate-100/60">
            <Sidebar activePage={openApp} setActivePage={setOpenApp} toggleView={toggleView} onGoHome={() => setOpenApp(null)} onLogout={onLogout} />
            <main className="flex-1 overflow-y-auto pl-20 sm:pl-64">
              <header className="sticky top-0 z-20 bg-slate-100/60 backdrop-blur-md border-b border-slate-200/80 px-8 py-4 flex justify-between items-center">
                <h1 className="text-2xl font-bold text-slate-800">{activeModule.label}</h1>
                <div className="relative">
                  <button onClick={() => setShowNotifications(!showNotifications)} className="relative p-2 rounded-full hover:bg-slate-200 transition-colors">
                    <BellIcon className="w-6 h-6 text-slate-600" />
                    {unreadCount > 0 && (
                      <span className="absolute top-1 right-1 flex h-4 w-4">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-4 w-4 bg-red-500 text-white text-xs items-center justify-center">{unreadCount}</span>
                      </span>
                    )}
                  </button>
                  {showNotifications && (
                    <div className="absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-xl border border-slate-200 z-50 animate-fade-in">
                      <div className="p-3 border-b border-slate-200 flex justify-between items-center">
                        <h3 className="font-semibold text-sm">Bildirimler</h3>
                        {unreadCount > 0 && <button onClick={handleMarkAllAsRead} className="text-xs text-sky-600 hover:underline">Tümünü okundu işaretle</button>}
                      </div>
                      <div className="max-h-80 overflow-y-auto">
                        {notifications.length > 0 ? notifications.map(n => (
                          <div key={n.id} className={`p-3 border-b border-slate-100 ${!n.read ? 'bg-sky-50' : ''}`}>
                            <p className="text-sm text-slate-700">{n.message}</p>
                            <p className="text-xs text-slate-400 mt-1">{new Date(n.timestamp).toLocaleString()}</p>
                          </div>
                        )) : <p className="p-4 text-sm text-slate-500 text-center">Yeni bildirim yok.</p>}
                      </div>
                    </div>
                  )}
                </div>
              </header>
              <div className="p-8">
                {renderPage()}
              </div>
            </main>
          </div>
        ) : (
          <HomeScreen 
            items={draggableItems} 
            onPositionChange={handleUpdateItemPosition} 
            onOpenApp={setOpenApp}
            onOpenDrawingCanvas={handleOpenDrawingCanvas}
          />
        )}
        {isDrawingOpen && <DrawingCanvas onSave={handleSaveDrawing} onClose={() => setIsDrawingOpen(false)} />}
      </div>
    );
};

// FIX: Added default export to resolve the module import error in App.tsx.
export default BusinessOS;
