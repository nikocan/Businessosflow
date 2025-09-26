import React, { useState, useMemo, Fragment } from 'react';
import { Product, StockMovement, Warehouse, Notification, StockMovementType } from '../../types';
import AITagsModal from '../common/AITagsModal';
import StockMovementModal from '../common/StockMovementModal';
import { SparklesIcon, ArrowsRightLeftIcon } from '../common/Icons';

// Helper functions
const calculateDaysRemaining = (dateStr: string) => {
    const expDate = new Date(dateStr);
    const today = new Date();
    expDate.setHours(0, 0, 0, 0);
    today.setHours(0, 0, 0, 0);
    const diffTime = expDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
};

const getStockLevelStatus = (product: Product): { text: string; color: string; } => {
    if (product.stock <= 0) {
        return { text: 'Stok Yok', color: 'bg-red-100 text-red-700' };
    }
    if (product.stock < product.minStockLevel) {
        return { text: 'Az Stok', color: 'bg-amber-100 text-amber-700' };
    }
    return { text: 'Stokta', color: 'bg-emerald-100 text-emerald-700' };
};

// Icon Components
const CubeIcon: React.FC = () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M21 7.5l-9-5.25L3 7.5m18 0l-9 5.25m9-5.25v9l-9 5.25M3 7.5l9 5.25M3 7.5v9l9 5.25m0-9v9" /></svg>;
const CurrencyDollarIcon: React.FC = () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>;
const ClockIcon: React.FC = () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>;
const ExclamationTriangleIcon: React.FC = () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" /></svg>;
const ArchiveBoxXMarkIcon: React.FC = () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M8.25 7.5V6.108c0-1.135.845-2.098 1.976-2.192.373-.03.748-.03 1.125 0 1.131.094 1.976 1.057 1.976 2.192V7.5M12 21a9 9 0 100-18 9 9 0 000 18zm-1.06-5.53a.75.75 0 101.06 1.06L12 13.06l.53.53a.75.75 0 001.06-1.06L13.06 12l.53-.53a.75.75 0 00-1.06-1.06L12 10.94l-.53.53a.75.75 0 00-1.06 1.06l.53.53z" /></svg>;

// UI Components
const StatCard: React.FC<{ title: string; value: string | number; icon: React.ReactNode }> = ({ title, value, icon }) => (
    <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-col justify-between transition-all duration-300 hover:shadow-lg hover:border-sky-300">
        <div className="flex justify-between items-center">
            <p className="text-sm text-slate-500">{title}</p>
            <div className="text-sky-600">{icon}</div>
        </div>
        <p className="text-2xl font-bold text-slate-800 mt-2">{value}</p>
    </div>
);

const ProductCard: React.FC<{ 
    product: Product; 
    onAITagsClick: (product: Product) => void;
    onAddMovementClick: (product: Product) => void;
    isExpanded: boolean;
    onToggleExpand: (productId: string) => void;
    movements: StockMovement[];
    warehouseName: string;
}> = ({ product, onAITagsClick, onAddMovementClick, isExpanded, onToggleExpand, movements, warehouseName }) => {
    const daysRemaining = calculateDaysRemaining(product.expirationDate);
    const stockStatus = getStockLevelStatus(product);
    const totalValue = product.price * product.stock;

    const MetricDisplay: React.FC<{ label: string; children: React.ReactNode }> = ({ label, children }) => (
        <div>
            <p className="text-xs text-slate-500">{label}</p>
            {children}
        </div>
    );

    return (
        <div className="bg-white rounded-xl border border-slate-200 mb-2 transition-all duration-300 hover:border-sky-400 hover:shadow-md">
            <div 
                className="p-4 cursor-pointer"
                onClick={() => onToggleExpand(product.id)}
            >
                {/* Top Section: Info & Actions */}
                <div className="flex justify-between items-start gap-4">
                    <div>
                        <h3 className="font-bold text-slate-800 text-md">{product.name}</h3>
                         <p className="text-xs text-slate-500 mt-1">
                            SKU: <span className="font-semibold text-slate-600">{product.sku}</span> | 
                            Kategori: <span className="font-semibold text-slate-600">{product.category}</span>
                        </p>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
                        <button 
                            onClick={(e) => { e.stopPropagation(); onAITagsClick(product); }}
                            className="p-2 rounded-lg text-slate-500 hover:bg-sky-100 hover:text-sky-600 transition-colors"
                            title="AI ile etiket önerileri al"
                        >
                            <SparklesIcon className="w-5 h-5" />
                        </button>
                         <button 
                            onClick={(e) => { e.stopPropagation(); onAddMovementClick(product); }}
                            className="p-2 text-slate-500 hover:text-sky-700 hover:bg-sky-100 rounded-lg transition-colors"
                            title="Stok Hareketi Ekle"
                        >
                            <ArrowsRightLeftIcon className="w-5 h-5" />
                        </button>
                    </div>
                </div>

                {/* Middle Section: Metrics Grid */}
                <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-4 border-t border-slate-100 pt-4">
                    <MetricDisplay label="Stok Seviyesi">
                        <p className="font-bold text-slate-800 text-lg">{product.stock} <span className="text-xs font-normal text-slate-400">/ {product.targetStock}</span></p>
                        <p className={`text-xs font-medium px-1.5 py-0.5 rounded-full inline-block ${stockStatus.color}`}>{stockStatus.text}</p>
                        <p className="text-xs text-slate-400 mt-1">Min: {product.minStockLevel}</p>
                    </MetricDisplay>
                    
                    <MetricDisplay label="Değer">
                        <p className="font-bold text-slate-800 text-lg">₺{totalValue.toLocaleString('tr-TR', { maximumFractionDigits: 2 })}</p>
                        <p className="text-xs text-slate-400 mt-1">Birim: ₺{product.price.toFixed(2)}</p>
                    </MetricDisplay>
                    
                    <MetricDisplay label="Lojistik">
                        <p className="font-semibold text-slate-800">{new Date(product.expirationDate).toLocaleDateString('tr-TR', { day: '2-digit', month: '2-digit', year: 'numeric' })}</p>
                        <p className={`text-xs font-bold ${daysRemaining < 30 ? 'text-red-600' : daysRemaining < 90 ? 'text-amber-600' : 'text-slate-500'}`}>{daysRemaining} gün kaldı</p>
                        <p className="text-xs text-slate-400 mt-1">Lot: {product.lotNumber}</p>
                    </MetricDisplay>

                    <MetricDisplay label="Konum">
                        <p className="font-semibold text-slate-800 truncate" title={warehouseName}>{warehouseName}</p>
                        <p className="text-xs text-slate-400 mt-1">Raf: {product.location}</p>
                    </MetricDisplay>
                </div>
                
                {/* Bottom Section: Tags */}
                <div className="mt-4 pt-4 border-t border-slate-100">
                    <div className="flex flex-wrap items-center gap-2">
                        {product.tags.map(tag => (
                            <span key={tag} className="px-2 py-1 bg-slate-100 text-slate-600 text-xs rounded-full">{tag}</span>
                        ))}
                    </div>
                </div>
            </div>
             {isExpanded && (
                <div className="p-4 border-t border-slate-200 bg-slate-50/50 animate-fade-in">
                    <h4 className="font-semibold text-sm text-slate-600 mb-2">Stok Hareket Geçmişi</h4>
                    {movements.length > 0 ? (
                        <div className="max-h-48 overflow-y-auto">
                            <table className="w-full text-xs text-left">
                                <thead className="text-slate-500">
                                    <tr>
                                        <th className="p-2 font-medium">Tarih</th>
                                        <th className="p-2 font-medium">Tür</th>
                                        <th className="p-2 font-medium">Miktar</th>
                                        <th className="p-2 font-medium">Neden</th>
                                        <th className="p-2 font-medium">Kullanıcı</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {movements.map(m => (
                                        <tr key={m.id} className="border-t border-slate-200">
                                            <td className="p-2 text-slate-600">{new Date(m.date).toLocaleDateString('tr-TR')}</td>
                                            <td className={`p-2 font-semibold ${m.type === 'Giriş' ? 'text-emerald-600' : 'text-red-600'}`}>{m.type}</td>
                                            <td className="p-2 font-semibold">{m.quantity}</td>
                                            <td className="p-2 text-slate-600">{m.reason}</td>
                                            <td className="p-2 text-slate-500">{m.user}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    ) : (
                        <p className="text-center text-xs text-slate-500 py-4">Bu ürün için stok hareketi bulunmuyor.</p>
                    )}
                </div>
            )}
        </div>
    );
};

interface ProductsProps {
    products: Product[];
    setProducts: React.Dispatch<React.SetStateAction<Product[]>>;
    stockMovements: StockMovement[];
    setStockMovements: React.Dispatch<React.SetStateAction<StockMovement[]>>;
    warehouses: Warehouse[];
    setNotifications: React.Dispatch<React.SetStateAction<Notification[]>>;
}

// Main Component
const Products: React.FC<ProductsProps> = ({ products, setProducts, stockMovements, setStockMovements, warehouses, setNotifications }) => {
    const [selectedProductForAITags, setSelectedProductForAITags] = useState<Product | null>(null);
    const [selectedProductForMovement, setSelectedProductForMovement] = useState<Product | null>(null);
    const [expandedProductId, setExpandedProductId] = useState<string | null>(null);

    const handleToggleExpand = (productId: string) => {
        setExpandedProductId(prevId => (prevId === productId ? null : productId));
    };

    const handleAITagsClick = (product: Product) => {
        setSelectedProductForAITags(product);
    };

    const handleAddTags = (productId: string, newTags: string[]) => {
        setProducts(prevProducts =>
            prevProducts.map(p => {
                if (p.id === productId) {
                    const combinedTags = [...p.tags, ...newTags];
                    const uniqueTags = Array.from(new Set(combinedTags));
                    return { ...p, tags: uniqueTags };
                }
                return p;
            })
        );
        setSelectedProductForAITags(null); // Close modal
    };
    
    const handleSaveStockMovement = (movement: Omit<StockMovement, 'id' | 'date' | 'user'>) => {
        const newMovement: StockMovement = {
            ...movement,
            id: `SM-${Date.now()}`,
            date: new Date().toISOString().split('T')[0], // YYYY-MM-DD
            user: 'Sistem Admin' // Mock user
        };

        setStockMovements(prev => [newMovement, ...prev]);

        setProducts(prev => prev.map(p => {
            if (p.id === movement.productId) {
                const oldStock = p.stock;
                const newStockValue = movement.type === StockMovementType.In
                    ? oldStock + movement.quantity
                    : oldStock - movement.quantity;
                const newStock = newStockValue < 0 ? 0 : newStockValue;
                
                if (movement.type === StockMovementType.Out && newStock < p.minStockLevel && oldStock >= p.minStockLevel) {
                    const newNotification: Notification = {
                        id: `notif-${p.id}-${Date.now()}`,
                        message: `"${p.name}" ürününde stok azaldı! Kalan: ${newStock}`,
                        read: false,
                        timestamp: new Date().toISOString(),
                    };
                    setNotifications(prevNotifs => [newNotification, ...prevNotifs]);
                }
                return { ...p, stock: newStock };
            }
            return p;
        }));
        setSelectedProductForMovement(null);
    };

    const kpiData = useMemo(() => {
        const totalValue = products.reduce((sum, p) => sum + p.price * p.stock, 0);
        const expiringSoon = products.filter(p => calculateDaysRemaining(p.expirationDate) <= 90).length;
        const lowStock = products.filter(p => p.stock > 0 && p.stock < p.minStockLevel).length;
        const outOfStock = products.filter(p => p.stock === 0).length;
        return { totalValue, expiringSoon, lowStock, outOfStock };
    }, [products]);

    const specialWarehouseCount = useMemo(() => {
        const specialWarehouse = warehouses.find(w => w.name.includes('Özel'));
        if (!specialWarehouse) return 0;
        return products.filter(p => p.warehouseId === specialWarehouse.id).length;
    }, [products, warehouses]);
    
    const warehouseMap = useMemo(() => {
        return warehouses.reduce((acc, wh) => {
            acc[wh.id] = wh.name;
            return acc;
        }, {} as Record<string, string>);
    }, [warehouses]);

    const getWarehouseName = (warehouseId: string) => {
        return warehouseMap[warehouseId] || 'Bilinmiyor';
    };

    return (
        <div className="space-y-6">
            <div>
                 {/* Header is handled in App.tsx */}
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                <StatCard title="Toplam Ürün" value={products.length} icon={<CubeIcon />} />
                <StatCard title="Toplam Değer" value={`₺${kpiData.totalValue.toLocaleString('tr-TR', { maximumFractionDigits: 0 })}`} icon={<CurrencyDollarIcon />} />
                <StatCard title="Yakında Bitecek" value={kpiData.expiringSoon} icon={<ClockIcon />} />
                <StatCard title="Az Stok" value={kpiData.lowStock} icon={<ExclamationTriangleIcon />} />
                <StatCard title="Stok Yok" value={kpiData.outOfStock} icon={<ArchiveBoxXMarkIcon />} />
                <StatCard title="Özel Depolama" value={specialWarehouseCount} icon={<SparklesIcon className="w-5 h-5" />} />
            </div>

            {kpiData.expiringSoon > 0 && (
                <div className="bg-amber-50 border border-amber-200 text-amber-800 text-sm rounded-lg p-4 flex items-center gap-3 shadow-sm">
                    <ExclamationTriangleIcon/>
                    <p><span className="font-bold">{kpiData.expiringSoon} ürün</span> için son kullanma tarihi uyarısı var. <button className="underline hover:text-amber-900 font-semibold">Detayları görüntüle</button></p>
                </div>
            )}

            <div className="flex flex-col md:flex-row justify-between items-center gap-4 bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                <div className="flex flex-wrap items-center gap-2">
                    <input type="text" placeholder="Ürün ara..." className="bg-white border-slate-300 rounded-md py-2 px-3 text-sm w-full sm:w-auto" />
                    <select className="bg-white border-slate-300 rounded-md py-2 px-3 text-sm"><option>Tüm Kategoriler</option></select>
                    <select className="bg-white border-slate-300 rounded-md py-2 px-3 text-sm"><option>Tüm Durumlar</option></select>
                    <select className="bg-white border-slate-300 rounded-md py-2 px-3 text-sm"><option>Tüm Markalar</option></select>
                    <select className="bg-white border-slate-300 rounded-md py-2 px-3 text-sm"><option>Tüm Depolar</option></select>
                </div>
                <div className="flex gap-2">
                    <button className="bg-sky-600 text-white font-semibold py-2 px-4 rounded-md hover:bg-sky-700 transition-all shadow-sm active:scale-95 w-full sm:w-auto">+ Yeni Ürün</button>
                </div>
            </div>

            <div className="space-y-2">
                {products.map(product => (
                    <ProductCard
                        key={product.id}
                        product={product}
                        onAITagsClick={handleAITagsClick}
                        onAddMovementClick={() => setSelectedProductForMovement(product)}
                        isExpanded={expandedProductId === product.id}
                        onToggleExpand={handleToggleExpand}
                        movements={stockMovements.filter(m => m.productId === product.id).sort((a,b) => new Date(b.date).getTime() - new Date(a.date).getTime()).slice(0, 5)}
                        warehouseName={getWarehouseName(product.warehouseId)}
                    />
                ))}
            </div>
            
            {selectedProductForAITags && (
                <AITagsModal 
                    product={selectedProductForAITags}
                    movements={stockMovements.filter(m => m.productId === selectedProductForAITags.id)}
                    onClose={() => setSelectedProductForAITags(null)} 
                    onAddTags={handleAddTags}
                />
            )}
            {selectedProductForMovement && (
                <StockMovementModal
                    product={selectedProductForMovement}
                    onClose={() => setSelectedProductForMovement(null)}
                    onSave={handleSaveStockMovement}
                />
            )}
        </div>
    );
};

// FIX: Added default export to resolve module import error.
export default Products;