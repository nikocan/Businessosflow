
import React, { useState, useMemo } from 'react';
import type { MarketplaceData, MarketplaceListing, MarketplaceReview } from '../../types';
import { mockMarketplaceData, mockMarketplaceListings, mockMarketplaceReviews, mockProducts } from '../../data/mockData';

// --- SUB-COMPONENTS ---

const MarketplaceCard: React.FC<{ data: MarketplaceData; isSelected: boolean; onClick: () => void; }> = ({ data, isSelected, onClick }) => (
    <button
        onClick={onClick}
        className={`p-4 rounded-xl border-2 transition-all duration-200 text-left w-full ${isSelected ? 'border-sky-500 bg-sky-50 shadow-lg scale-105' : 'bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50'}`}
    >
        <div className="flex items-center gap-3">
            <img src={data.platform.logoUrl} alt={data.platform.name} className="h-10 w-10 rounded-full" />
            <div>
                <p className="font-bold text-slate-800">{data.platform.name}</p>
                <p className={`text-xs font-semibold text-${data.platform.color}`}>Mağaza Paneli</p>
            </div>
        </div>
        <div className="mt-3 flex justify-between items-baseline">
            <span className="text-2xl font-bold text-slate-800">₺{data.totalSales.toLocaleString()}</span>
            <span className="text-sm text-emerald-600 font-semibold">+{data.newOrders} yeni sipariş</span>
        </div>
    </button>
);

const StatCard: React.FC<{ title: string; value: string; }> = ({ title, value }) => (
    <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
        <p className="text-sm text-slate-500">{title}</p>
        <p className="text-2xl font-bold text-slate-800">{value}</p>
    </div>
);

type Tab = 'summary' | 'products' | 'reviews';

const TabButton: React.FC<{ name: string; tab: Tab; activeTab: Tab; setActiveTab: (tab: Tab) => void; }> = ({ name, tab, activeTab, setActiveTab }) => (
    <button
        onClick={() => setActiveTab(tab)}
        className={`${activeTab === tab ? 'bg-sky-600 text-white' : 'text-slate-500 hover:bg-slate-100 hover:text-slate-800'} px-4 py-2 font-medium text-sm rounded-md transition-colors`}
    >
        {name}
    </button>
);

// --- MAIN COMPONENT ---

const Marketplace: React.FC = () => {
    const [selectedPlatformData, setSelectedPlatformData] = useState<MarketplaceData | null>(mockMarketplaceData[0]);
    const [activeTab, setActiveTab] = useState<Tab>('summary');

    const platformListings = useMemo(() => {
        if (!selectedPlatformData) return [];
        return mockMarketplaceListings.filter(l => l.platformId === selectedPlatformData.platform.id);
    }, [selectedPlatformData]);

    const platformReviews = useMemo(() => {
        if (!selectedPlatformData) return [];
        return mockMarketplaceReviews.filter(r => r.platformId === selectedPlatformData.platform.id);
    }, [selectedPlatformData]);


    const renderTabContent = () => {
        if (!selectedPlatformData) return null;

        switch (activeTab) {
            case 'summary':
                return <SummaryTab data={selectedPlatformData} />;
            case 'products':
                return <ProductsTab listings={platformListings} />;
            case 'reviews':
                return <ReviewsTab reviews={platformReviews} />;
            default:
                return null;
        }
    };

    return (
        <div className="space-y-6">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                {mockMarketplaceData.map(data => (
                    <MarketplaceCard
                        key={data.platform.id}
                        data={data}
                        isSelected={selectedPlatformData?.platform.id === data.platform.id}
                        onClick={() => {
                            setSelectedPlatformData(data);
                            setActiveTab('summary');
                        }}
                    />
                ))}
            </div>

            {selectedPlatformData && (
                <div className="bg-white rounded-xl border border-slate-200 shadow-sm animate-fade-in">
                    <div className="p-4 border-b border-slate-200 flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                        <div className="flex items-center gap-3">
                             <img src={selectedPlatformData.platform.logoUrl} alt={selectedPlatformData.platform.name} className="h-10 w-10" />
                            <h2 className="text-xl font-bold text-slate-800">{selectedPlatformData.platform.name} Yönetim Paneli</h2>
                        </div>
                         <div className="flex items-center gap-1 bg-slate-100 border border-slate-200 p-1 rounded-lg">
                            <TabButton name="Özet" tab="summary" activeTab={activeTab} setActiveTab={setActiveTab} />
                            <TabButton name="Ürünler" tab="products" activeTab={activeTab} setActiveTab={setActiveTab} />
                            <TabButton name="Yorumlar" tab="reviews" activeTab={activeTab} setActiveTab={setActiveTab} />
                        </div>
                    </div>
                    <div className="p-6 bg-slate-50/50">
                        {renderTabContent()}
                    </div>
                </div>
            )}
        </div>
    );
};

// --- TAB COMPONENTS ---

const SummaryTab: React.FC<{ data: MarketplaceData }> = ({ data }) => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 animate-fade-in">
        <StatCard title="Aylık Ciro" value={`₺${data.totalSales.toLocaleString()}`} />
        <StatCard title="Reklam Harcaması" value={`₺${data.adSpend.toLocaleString()}`} />
        <StatCard title="Mevcut Bakiye" value={`₺${data.balance.toLocaleString()}`} />
        <StatCard title="Yeni Siparişler" value={data.newOrders.toLocaleString()} />
    </div>
);

const ProductsTab: React.FC<{ listings: MarketplaceListing[] }> = ({ listings }) => {
    const [editableListings, setEditableListings] = useState(listings);

    const handleValueChange = (id: string, field: 'price' | 'stock', value: string) => {
        const numericValue = parseFloat(value) || 0;
        setEditableListings(prev =>
            prev.map(l => (l.id === id ? { ...l, [field]: numericValue } : l))
        );
    };
    
    const getProductBySku = (sku: string) => mockProducts.find(p => p.sku === sku);

    return (
        <div className="space-y-4 animate-fade-in">
            <div className="flex justify-end">
                <button className="bg-sky-600 text-white font-semibold py-2 px-4 rounded-md hover:bg-sky-700 shadow-sm">+ Yeni Ürün Ekle</button>
            </div>
            <div className="overflow-x-auto">
                <table className="min-w-full text-sm text-left text-slate-600">
                    <thead className="bg-slate-100 text-xs uppercase text-slate-400">
                        <tr>
                            <th className="px-4 py-2 font-medium">Ürün</th>
                            <th className="px-4 py-2 font-medium">Fiyat (₺)</th>
                            <th className="px-4 py-2 font-medium">Stok</th>
                            <th className="px-4 py-2 font-medium">Durum</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white">
                        {editableListings.map(l => {
                            const productInfo = getProductBySku(l.productSku);
                            return (
                                <tr key={l.id} className="border-b border-slate-200">
                                    <td className="px-4 py-2">
                                        <p className="font-semibold text-slate-800">{l.title}</p>
                                        <p className="text-xs text-slate-500">SKU: {l.productSku} | Marka: {productInfo?.brand}</p>
                                    </td>
                                    <td className="px-4 py-2">
                                        <input
                                            type="number"
                                            value={l.price}
                                            onChange={(e) => handleValueChange(l.id, 'price', e.target.value)}
                                            className="w-24 p-1 border border-slate-300 rounded-md text-sm"
                                        />
                                    </td>
                                    <td className="px-4 py-2">
                                        <input
                                            type="number"
                                            value={l.stock}
                                            onChange={(e) => handleValueChange(l.id, 'stock', e.target.value)}
                                            className="w-20 p-1 border border-slate-300 rounded-md text-sm"
                                        />
                                    </td>
                                    <td className="px-4 py-2">
                                        <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                                            l.platformStatus === 'Aktif' ? 'bg-emerald-100 text-emerald-700' :
                                            l.platformStatus === 'Pasif' ? 'bg-red-100 text-red-700' : 'bg-amber-100 text-amber-700'
                                        }`}>{l.platformStatus}</span>
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

const ReviewsTab: React.FC<{ reviews: MarketplaceReview[] }> = ({ reviews }) => (
    <div className="space-y-4 animate-fade-in">
        {reviews.length > 0 ? reviews.map(review => (
            <div key={review.id} className="bg-white border border-slate-200 p-4 rounded-lg">
                <div className="flex justify-between items-start">
                    <div>
                        <h4 className="font-bold text-slate-800">{review.title}</h4>
                        <p className="text-xs text-slate-500">Müşteri: {review.customerName} | Tarih: {review.date}</p>
                    </div>
                    <div className="flex items-center gap-1 text-amber-500">
                        {[...Array(5)].map((_, i) => (
                            <svg key={i} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className={`w-4 h-4 ${i < review.rating ? 'text-amber-400' : 'text-slate-300'}`}>
                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                            </svg>
                        ))}
                    </div>
                </div>
                <p className="text-sm text-slate-600 mt-2">{review.text}</p>
            </div>
        )) : (
            <p className="text-center text-slate-500 py-8">Bu pazar yeri için henüz yorum bulunmuyor.</p>
        )}
    </div>
);


export default Marketplace;