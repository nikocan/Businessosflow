import React, { useState, useMemo, Fragment } from 'react';
import type { Bayi, CariHareket, Order, Product } from '../../types';
import AddBayiModal from '../common/AddBayiModal';
import AddCariHareketModal from '../common/AddCariHareketModal';
import EditBayiModal from '../common/EditBayiModal';
import { ExclamationTriangleIcon } from '../common/Icons';

const bayiTipiColorMap: { [key in Bayi['bayiTipi']]: string } = {
    'Eczane': 'bg-sky-100 text-sky-800',
    'Ecza Deposu': 'bg-indigo-100 text-indigo-800',
    'Sağlık Kuruluşu': 'bg-emerald-100 text-emerald-800',
    'Diğer': 'bg-slate-100 text-slate-800',
};

type ExpandedTab = 'cari' | 'siparis' | 'bilgi';

interface BayilikProps {
    bayiler: Bayi[];
    setBayiler: React.Dispatch<React.SetStateAction<Bayi[]>>;
    cariHareketler: CariHareket[];
    setCariHareketler: React.Dispatch<React.SetStateAction<CariHareket[]>>;
    orders: Order[];
    products: Product[];
}

const Bayilik: React.FC<BayilikProps> = ({ bayiler, setBayiler, cariHareketler, setCariHareketler, orders, products }) => {
    const [expandedRow, setExpandedRow] = useState<string | null>(null);
    const [activeTab, setActiveTab] = useState<ExpandedTab>('cari');
    const [isAddBayiModalOpen, setIsAddBayiModalOpen] = useState(false);
    const [selectedBayiForCari, setSelectedBayiForCari] = useState<Bayi | null>(null);
    const [bayiToEdit, setBayiToEdit] = useState<Bayi | null>(null);

    const handleRowClick = (bayiId: string) => {
        if (expandedRow === bayiId) {
            setExpandedRow(null);
        } else {
            setExpandedRow(bayiId);
            setActiveTab('cari');
        }
    };
    
    const handleAddBayi = (newBayiData: Omit<Bayi, 'id' | 'bakiye'>) => {
        const newBayi: Bayi = {
            id: `BAYI-${Date.now()}`,
            ...newBayiData,
            bakiye: 0, 
        };
        setBayiler(prev => [newBayi, ...prev]);
        setIsAddBayiModalOpen(false);
    };

    const handleUpdateBayi = (updatedBayi: Bayi) => {
        setBayiler(prev => prev.map(b => b.id === updatedBayi.id ? updatedBayi : b));
        setBayiToEdit(null);
    };

    const handleAddCariHareket = (hareket: Omit<CariHareket, 'id' | 'date' | 'bayiId'>) => {
        if (!selectedBayiForCari) return;

        const newHareket: CariHareket = {
            id: `CH-${Date.now()}`,
            bayiId: selectedBayiForCari.id,
            date: new Date().toISOString().split('T')[0],
            ...hareket,
        };
        setCariHareketler(prev => [newHareket, ...prev]);

        setBayiler(prevBayiler =>
            prevBayiler.map(bayi => {
                if (bayi.id === selectedBayiForCari.id) {
                    const newBakiye = hareket.type === 'Borç'
                        ? bayi.bakiye - hareket.amount
                        : bayi.bakiye + hareket.amount;
                    return { ...bayi, bakiye: newBakiye };
                }
                return bayi;
            })
        );
        setSelectedBayiForCari(null);
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div></div>
                 <button 
                    onClick={() => setIsAddBayiModalOpen(true)}
                    className="bg-sky-600 text-white font-semibold py-2 px-4 rounded-md hover:bg-sky-700 transition-all duration-150 shadow-md hover:shadow-lg hover:scale-105"
                >
                    + Yeni Bayi Ekle
                </button>
            </div>
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="min-w-full text-sm text-left text-slate-600">
                        <thead className="bg-slate-50 text-xs uppercase text-slate-400">
                            <tr>
                                <th scope="col" className="px-6 py-3 w-12"></th>
                                <th scope="col" className="px-6 py-3 font-medium">Bayi Adı</th>
                                <th scope="col" className="px-6 py-3 font-medium">Bayi Tipi</th>
                                <th scope="col" className="px-6 py-3 font-medium">Bakiye</th>
                                <th scope="col" className="px-6 py-3 font-medium">Kredi Limiti</th>
                                <th scope="col" className="px-6 py-3 font-medium">İletişim</th>
                            </tr>
                        </thead>
                        <tbody>
                           {bayiler.map(bayi => (
                               <BayiRow 
                                   key={bayi.id} 
                                   bayi={bayi}
                                   isExpanded={expandedRow === bayi.id}
                                   onRowClick={handleRowClick}
                                   activeTab={activeTab}
                                   setActiveTab={setActiveTab}
                                   cariHareketler={cariHareketler.filter(c => c.bayiId === bayi.id)}
                                   orders={orders.filter(o => o.bayiId === bayi.id)}
                                   products={products}
                                   onAddHareketClick={() => setSelectedBayiForCari(bayi)}
                                   onEditBayiClick={() => setBayiToEdit(bayi)}
                               />
                           ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {isAddBayiModalOpen && (
                <AddBayiModal
                    onClose={() => setIsAddBayiModalOpen(false)}
                    onAddBayi={handleAddBayi}
                />
            )}
            {selectedBayiForCari && (
                <AddCariHareketModal
                    bayi={selectedBayiForCari}
                    onClose={() => setSelectedBayiForCari(null)}
                    onSave={handleAddCariHareket}
                />
            )}
            {bayiToEdit && (
                <EditBayiModal
                    bayi={bayiToEdit}
                    onClose={() => setBayiToEdit(null)}
                    onUpdateBayi={handleUpdateBayi}
                />
            )}
        </div>
    );
};

const BayiRow = ({ bayi, isExpanded, onRowClick, activeTab, setActiveTab, cariHareketler, orders, products, onAddHareketClick, onEditBayiClick }: { bayi: Bayi, isExpanded: boolean, onRowClick: (id: string) => void, activeTab: ExpandedTab, setActiveTab: (tab: ExpandedTab) => void, cariHareketler: CariHareket[], orders: Order[], products: Product[], onAddHareketClick: () => void, onEditBayiClick: () => void }) => {
    return (
        <Fragment>
             <tr className="border-b border-slate-200 hover:bg-slate-50 cursor-pointer transition-colors duration-150" onClick={() => onRowClick(bayi.id)}>
                <td className="px-6 py-4">
                    <span className="text-sky-600 transition-transform duration-200" style={{ transform: isExpanded ? 'rotate(90deg)' : 'rotate(0deg)', display: 'inline-block' }}>
                        ►
                    </span>
                </td>
                <td className="px-6 py-4 font-medium text-slate-900">
                    <div className="flex items-center gap-2">
                        <span>{bayi.name}</span>
                        {Math.abs(bayi.bakiye) > bayi.krediLimiti && (
                            <div className="group relative">
                                <ExclamationTriangleIcon className="w-5 h-5 text-red-500" />
                                <span className="absolute -top-8 left-1/2 -translate-x-1/2 w-max bg-slate-800 text-white text-xs rounded-md px-2 py-1 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                                    Kredi limiti aşıldı!
                                </span>
                            </div>
                        )}
                    </div>
                </td>
                <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${bayiTipiColorMap[bayi.bayiTipi]}`}>
                        {bayi.bayiTipi}
                    </span>
                </td>
                <td className={`px-6 py-4 font-semibold ${bayi.bakiye < 0 ? 'text-red-600' : 'text-emerald-600'}`}>
                    {bayi.bakiye < 0 ? 'Borçlu' : 'Alacaklı'}: ₺{Math.abs(bayi.bakiye).toFixed(2)}
                </td>
                <td className="px-6 py-4">₺{bayi.krediLimiti.toFixed(2)}</td>
                <td className="px-6 py-4">
                    <div className="text-slate-700">{bayi.email}</div>
                    <div className="text-slate-500">{bayi.phone}</div>
                </td>
            </tr>
            {isExpanded && (
                 <tr className="bg-slate-50">
                    <td colSpan={6} className="p-0">
                        <div className="p-4 animate-fade-in">
                            <div className="border-b border-slate-200">
                                <nav className="flex space-x-2" aria-label="Tabs">
                                    <button onClick={() => setActiveTab('cari')} className={`px-3 py-2 font-medium text-sm rounded-t-lg ${activeTab === 'cari' ? 'bg-white border-slate-200 border-x border-t text-sky-600' : 'text-slate-500 hover:text-slate-700'}`}>Cari Hesap Ekstresi</button>
                                    <button onClick={() => setActiveTab('siparis')} className={`px-3 py-2 font-medium text-sm rounded-t-lg ${activeTab === 'siparis' ? 'bg-white border-slate-200 border-x border-t text-sky-600' : 'text-slate-500 hover:text-slate-700'}`}>Sipariş Geçmişi</button>
                                    <button onClick={() => setActiveTab('bilgi')} className={`px-3 py-2 font-medium text-sm rounded-t-lg ${activeTab === 'bilgi' ? 'bg-white border-slate-200 border-x border-t text-sky-600' : 'text-slate-500 hover:text-slate-700'}`}>Bayi Bilgileri</button>
                                </nav>
                            </div>
                            <div className="bg-white p-4 rounded-b-lg border-x border-b border-slate-200">
                                {activeTab === 'cari' && <CariHesapTab hareketler={cariHareketler} onAddHareketClick={onAddHareketClick} />}
                                {activeTab === 'siparis' && <SiparisGecmisiTab orders={orders} products={products} />}
                                {activeTab === 'bilgi' && <BayiBilgiTab bayi={bayi} onEditClick={onEditBayiClick} />}
                            </div>
                        </div>
                    </td>
                </tr>
            )}
        </Fragment>
    );
};

const CariHesapTab = ({ hareketler, onAddHareketClick }: { hareketler: CariHareket[], onAddHareketClick: () => void }) => {
    const [startDate, setStartDate] = useState('');
    const [endDate, setEndDate] = useState('');
    const [typeFilter, setTypeFilter] = useState<'Tümü' | 'Borç' | 'Tahsilat'>('Tümü');

    const filteredHareketler = useMemo(() => {
        return hareketler
            .filter(h => {
                if (typeFilter !== 'Tümü' && h.type !== typeFilter) {
                    return false;
                }
                const hareketDate = new Date(h.date);
                if (startDate && new Date(startDate) > hareketDate) {
                    return false;
                }
                if (endDate && new Date(endDate) < hareketDate) {
                    return false;
                }
                return true;
            })
            .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    }, [hareketler, startDate, endDate, typeFilter]);

    const clearFilters = () => {
        setStartDate('');
        setEndDate('');
        setTypeFilter('Tümü');
    };

    return (
    <div>
        <div className="p-3 bg-slate-50 rounded-lg border border-slate-200 mb-4 flex flex-wrap items-center gap-4 text-xs">
            <div className="flex items-center gap-2">
                <label htmlFor="startDate" className="font-medium text-slate-600">Başlangıç:</label>
                <input type="date" id="startDate" value={startDate} onChange={e => setStartDate(e.target.value)} className="border-slate-300 rounded-md p-1.5"/>
            </div>
            <div className="flex items-center gap-2">
                <label htmlFor="endDate" className="font-medium text-slate-600">Bitiş:</label>
                <input type="date" id="endDate" value={endDate} onChange={e => setEndDate(e.target.value)} className="border-slate-300 rounded-md p-1.5"/>
            </div>
            <div className="flex items-center gap-2">
                 <label htmlFor="typeFilter" className="font-medium text-slate-600">Tür:</label>
                 <select id="typeFilter" value={typeFilter} onChange={e => setTypeFilter(e.target.value as any)} className="border-slate-300 rounded-md p-1.5">
                     <option>Tümü</option>
                     <option>Borç</option>
                     <option>Tahsilat</option>
                 </select>
            </div>
            <button onClick={clearFilters} className="text-sky-600 hover:underline font-semibold">Filtreyi Temizle</button>
            <div className="flex-grow text-right">
                 <button
                    onClick={onAddHareketClick}
                    className="bg-white text-slate-700 font-semibold py-1.5 px-3 rounded-md hover:bg-slate-100 border border-slate-300 transition-colors"
                >
                    + Yeni İşlem Ekle
                </button>
            </div>
        </div>
        <div className="max-h-64 overflow-y-auto">
            {filteredHareketler.length === 0 ? <p className="text-center text-slate-500 py-4">Filtreye uygun cari hareket bulunmuyor.</p> : (
                <table className="min-w-full text-xs">
                    <thead className="bg-slate-50 text-slate-500">
                        <tr>
                            <th className="p-2 text-left font-medium">Tarih</th>
                            <th className="p-2 text-left font-medium">Açıklama</th>
                            <th className="p-2 text-right font-medium">Tutar</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredHareketler.map(h => (
                            <tr key={h.id} className="border-b border-slate-100">
                                <td className="p-2">{new Date(h.date).toLocaleDateString('tr-TR')}</td>
                                <td className="p-2">{h.description}</td>
                                <td className={`p-2 text-right font-semibold ${h.type === 'Borç' ? 'text-red-600' : 'text-emerald-600'}`}>{h.type === 'Borç' ? '-' : '+'}₺{h.amount.toFixed(2)}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    </div>
    );
};

const SiparisGecmisiTab = ({ orders, products }: { orders: Order[], products: Product[] }) => {
    const [expandedOrderRows, setExpandedOrderRows] = useState<Record<string, boolean>>({});

    const productMap = useMemo(() => {
        return products.reduce((acc, product) => {
            acc[product.id] = product;
            return acc;
        }, {} as Record<string, Product>);
    }, [products]);

    const toggleRow = (orderId: string) => {
        setExpandedOrderRows(prev => ({
            ...prev,
            [orderId]: !prev[orderId]
        }));
    };

    return (
        <div className="max-h-96 overflow-y-auto">
            {orders.length === 0 ? <p className="text-center text-slate-500 py-4">Sipariş geçmişi bulunmuyor.</p> : (
                <table className="min-w-full text-xs">
                    <thead className="bg-slate-50 text-slate-500 sticky top-0">
                        <tr>
                            <th className="p-2 w-8"></th>
                            <th className="p-2 text-left font-medium">Sipariş ID</th>
                            <th className="p-2 text-left font-medium">Tarih</th>
                            <th className="p-2 text-left font-medium">Durum</th>
                            <th className="p-2 text-right font-medium">Tutar</th>
                        </tr>
                    </thead>
                    <tbody>
                        {orders.map(order => (
                            <Fragment key={order.id}>
                                <tr className="border-b border-slate-100 hover:bg-slate-50 cursor-pointer" onClick={() => toggleRow(order.id)}>
                                    <td className="p-2 text-center">
                                         <span className="text-slate-500 transition-transform duration-200 inline-block" style={{ transform: expandedOrderRows[order.id] ? 'rotate(90deg)' : 'rotate(0deg)' }}>
                                            ›
                                        </span>
                                    </td>
                                    <td className="p-2 font-semibold text-sky-600">{order.id}</td>
                                    <td className="p-2">{new Date(order.date).toLocaleDateString('tr-TR')}</td>
                                    <td className="p-2">{order.status}</td>
                                    <td className="p-2 text-right font-semibold">₺{order.total.toFixed(2)}</td>
                                </tr>
                                <tr className="bg-white">
                                    <td colSpan={5} className="p-0" style={{ border: 'none' }}>
                                        <div 
                                            style={{ 
                                                maxHeight: expandedOrderRows[order.id] ? '500px' : '0px',
                                                transition: 'max-height 0.35s ease-in-out'
                                            }}
                                            className="overflow-hidden"
                                        >
                                            <div className="p-3 bg-slate-100/50">
                                                <h5 className="font-bold text-slate-600 mb-2">Sipariş Detayları</h5>
                                                <table className="min-w-full text-xs bg-white rounded-md overflow-hidden shadow-sm border border-slate-200">
                                                    <thead className="bg-slate-200 text-slate-600">
                                                        <tr>
                                                            <th className="p-2 text-left font-medium">Ürün Adı</th>
                                                            <th className="p-2 text-left font-medium">Barkod (SKU)</th>
                                                            <th className="p-2 text-center font-medium">Adet</th>
                                                            <th className="p-2 text-right font-medium">Birim Fiyat</th>
                                                            <th className="p-2 text-right font-medium">Toplam</th>
                                                        </tr>
                                                    </thead>
                                                    <tbody>
                                                        {order.items.map(item => {
                                                            const product = productMap[item.id];
                                                            const totalItemPrice = item.price * item.quantity;
                                                            return (
                                                                <tr key={item.id} className="border-b border-slate-100 last:border-b-0">
                                                                    <td className="p-2 font-medium text-slate-700">{item.name}</td>
                                                                    <td className="p-2 text-slate-500">{product?.sku || 'N/A'}</td>
                                                                    <td className="p-2 text-center">{item.quantity}</td>
                                                                    <td className="p-2 text-right">₺{item.price.toFixed(2)}</td>
                                                                    <td className="p-2 text-right font-semibold">₺{totalItemPrice.toFixed(2)}</td>
                                                                </tr>
                                                            );
                                                        })}
                                                    </tbody>
                                                </table>
                                            </div>
                                        </div>
                                    </td>
                                </tr>
                            </Fragment>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    );
};


const BayiBilgiTab = ({ bayi, onEditClick }: { bayi: Bayi, onEditClick: () => void }) => (
    <div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm p-2">
            <div><strong className="text-slate-500">Yetkili Kişi:</strong> <span className="text-slate-800">{bayi.contactPerson}</span></div>
            <div><strong className="text-slate-500">Vergi No:</strong> <span className="text-slate-800">{bayi.vergiNo}</span></div>
            <div className="md:col-span-2"><strong className="text-slate-500">Adres:</strong> <span className="text-slate-800">{bayi.adres.line1}, {bayi.adres.district}/{bayi.adres.city}</span></div>
        </div>
        <div className="mt-4 pt-4 border-t border-slate-200 flex justify-end">
            <button
                onClick={onEditClick}
                className="bg-slate-100 text-slate-700 text-xs font-semibold py-1.5 px-3 rounded-md hover:bg-slate-200 transition-colors"
            >
                Bilgileri Düzenle
            </button>
        </div>
    </div>
);

export default Bayilik;