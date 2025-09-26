import React, { useState, useMemo } from 'react';
import { Customer, Product, Order, OrderStatus, Campaign, ProductStatus } from '../../types';
import { mockCustomers, mockCampaigns } from '../../data/mockData';
// FIX: Replaced non-existent UsersIcon with UserGroupIcon.
import { UserGroupIcon, PackageIcon, DocumentChartBarIcon } from './Icons';

interface AddOrderModalProps {
    onClose: () => void;
    onAddOrder: (order: Order) => void;
    products: Product[]; // Receive products from central state
}

interface OrderItem {
    product: Product;
    quantity: number;
}

// Mock data for cities and districts
const CITIES = ['İstanbul', 'Ankara', 'İzmir', 'Bursa', 'Antalya'];
const DISTRICTS: { [key: string]: string[] } = {
    'İstanbul': ['Beşiktaş', 'Kadıköy', 'Şişli', 'Fatih', 'Üsküdar', 'Ataşehir'],
    'Ankara': ['Çankaya', 'Kızılay', 'Yenimahalle', 'Keçiören'],
    'İzmir': ['Konak', 'Bornova', 'Karşıyaka', 'Buca'],
    'Bursa': ['Osmangazi', 'Nilüfer', 'Yıldırım'],
    'Antalya': ['Muratpaşa', 'Konyaaltı', 'Kepez'],
};


const AddOrderModal: React.FC<AddOrderModalProps> = ({ onClose, onAddOrder, products }) => {
    // Customer state
    const [customerSearch, setCustomerSearch] = useState('');
    const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
    const [showNewCustomerForm, setShowNewCustomerForm] = useState(false);
    
    // New Customer Form State
    const [newCustomer, setNewCustomer] = useState({ name: '', email: '', phone: '', line1: '', city: '', district: '' });

    // Order state
    const [orderItems, setOrderItems] = useState<OrderItem[]>([]);
    const [productSearch, setProductSearch] = useState('');
    const [discount, setDiscount] = useState(0);
    const [notes, setNotes] = useState('');
    const [selectedCampaignId, setSelectedCampaignId] = useState<string>('');

    const customerResults = useMemo(() => {
        if (!customerSearch) return [];
        return mockCustomers.filter(c =>
            c.name.toLowerCase().includes(customerSearch.toLowerCase()) ||
            c.email.toLowerCase().includes(customerSearch.toLowerCase())
        );
    }, [customerSearch]);

    const handleSelectCustomer = (customer: Customer) => {
        setSelectedCustomer(customer);
        setCustomerSearch('');
    };
    
    const handleCreateNewCustomer = () => {
        // Basic validation
        if (!newCustomer.name || !newCustomer.email) return;

        const newCustomerData: Customer = {
            id: `CUST-NEW-${Date.now()}`,
            name: newCustomer.name,
            email: newCustomer.email,
            phone: newCustomer.phone,
            address: {
                line1: newCustomer.line1,
                city: newCustomer.city,
                district: newCustomer.district,
            },
            totalSpent: 0,
            lastOrder: '',
            tags: ['Yeni Müşteri'],
        };
        // In a real app, you'd save this customer to your DB
        // For now, we'll just use it for this order
        setSelectedCustomer(newCustomerData);
        setShowNewCustomerForm(false);
    };


    const handleAddProduct = (productId: string) => {
        if (!productId) return;
        const product = products.find(p => p.id === productId);
        if (!product) return;

        const existingItem = orderItems.find(item => item.product.id === productId);
        if (existingItem) {
            setOrderItems(orderItems.map(item => item.product.id === productId ? { ...item, quantity: item.quantity + 1 } : item));
        } else {
            setOrderItems([...orderItems, { product, quantity: 1 }]);
        }
        setProductSearch('');
    };
    
    const updateQuantity = (productId: string, newQuantity: number) => {
        if (newQuantity <= 0) {
            setOrderItems(orderItems.filter(item => item.product.id !== productId));
        } else {
            setOrderItems(orderItems.map(item => item.product.id === productId ? { ...item, quantity: newQuantity } : item));
        }
    };
    
    const subtotal = useMemo(() => orderItems.reduce((sum, item) => sum + item.product.price * item.quantity, 0), [orderItems]);
    
    const selectedCampaign = useMemo(() => {
        if (!selectedCampaignId) return null;
        return mockCampaigns.find(c => c.id === selectedCampaignId);
    }, [selectedCampaignId]);
    
    const campaignDiscount = useMemo(() => {
        if (!selectedCampaign) return 0;
        return subtotal * (selectedCampaign.discountPercentage / 100);
    }, [subtotal, selectedCampaign]);
    
    const total = subtotal - campaignDiscount - discount;

    const handleSubmit = () => {
        if (!selectedCustomer || orderItems.length === 0) {
            alert('Lütfen müşteri seçin ve en az bir ürün ekleyin.');
            return;
        }
        
        const shippingAddress = selectedCustomer.address ? 
            `${selectedCustomer.address.line1}, ${selectedCustomer.address.district}/${selectedCustomer.address.city}` : 'Adres bilgisi girilmedi';

        const newOrder: Order = {
            id: `TR-${Math.floor(Math.random() * 1000) + 1027}`, // Increment mock ID
            customerName: selectedCustomer.name,
            customerEmail: selectedCustomer.email,
            date: new Date().toLocaleDateString('tr-CA'),
            total: total,
            status: OrderStatus.Pending,
            items: orderItems.map(item => ({
                id: item.product.id,
                name: item.product.name,
                quantity: item.quantity,
                price: item.product.price,
            })),
            shippingAddress,
            appliedCampaign: selectedCampaign ? {
                id: selectedCampaign.id,
                name: selectedCampaign.name,
                discountPercentage: selectedCampaign.discountPercentage
            } : undefined,
            createdBy: 'Büşra Yılmaz', // Default user
        };
        onAddOrder(newOrder);
    };

    return (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fade-in">
            <div className="bg-slate-50 rounded-xl border border-slate-200 w-full max-w-5xl max-h-[90vh] flex flex-col shadow-2xl">
                <div className="p-4 border-b border-slate-200 bg-white rounded-t-xl flex justify-between items-center flex-shrink-0">
                    <h2 className="text-xl font-bold text-slate-800">Yeni Sipariş Oluştur</h2>
                    <button onClick={onClose} className="text-slate-400 hover:text-slate-800 text-2xl">&times;</button>
                </div>

                <div className="p-6 grid grid-cols-1 lg:grid-cols-5 gap-6 overflow-y-auto">
                    {/* Left Column: Customer & Products */}
                    <div className="lg:col-span-3 space-y-6">
                         {/* Müşteri Seçimi */}
                        <div className="bg-white border border-slate-200 p-4 rounded-lg shadow-sm">
                            <div className="flex justify-between items-center mb-3">
                                <h3 className="font-semibold text-green-600 flex items-center gap-2">
                                    {/* FIX: Replaced non-existent UsersIcon with UserGroupIcon. */}
                                    <UserGroupIcon className="w-6 h-6" color1="text-green-200" color2="text-green-600"/>
                                    1. Müşteri Bilgileri
                                </h3>
                                {!selectedCustomer && !showNewCustomerForm && (
                                    <button 
                                        onClick={() => { setShowNewCustomerForm(true); setCustomerSearch(''); }}
                                        className="text-xs font-semibold bg-slate-100 text-slate-700 px-3 py-1.5 rounded-md hover:bg-slate-200 transition-colors"
                                    >
                                        + Yeni Kayıt
                                    </button>
                                )}
                            </div>

                             {!selectedCustomer ? (
                           <>
                            {!showNewCustomerForm ? (
                                <div className="relative">
                                    <input
                                        type="text"
                                        value={customerSearch}
                                        onChange={e => setCustomerSearch(e.target.value)}
                                        placeholder="Müşteri ara (isim veya e-posta)"
                                        className="w-full bg-white border border-slate-300 rounded-md p-2 text-sm focus:ring-sky-500 focus:border-sky-500"
                                    />
                                    {customerResults.length > 0 && (
                                        <ul className="absolute z-10 w-full bg-white border border-slate-300 rounded-md mt-1 max-h-40 overflow-y-auto shadow-lg">
                                            {customerResults.map(c => (
                                                <li key={c.id} onClick={() => handleSelectCustomer(c)} className="p-2 hover:bg-sky-500 hover:text-white cursor-pointer text-sm">{c.name} - {c.email}</li>
                                            ))}
                                        </ul>
                                    )}
                                    {customerSearch && customerResults.length === 0 && (
                                        <div className="text-center p-4 text-sm text-slate-500">
                                            Müşteri bulunamadı. <button onClick={() => { setShowNewCustomerForm(true); setCustomerSearch(''); }} className="text-sky-600 font-semibold hover:underline">Yeni Müşteri Oluştur</button>
                                        </div>
                                    )}
                                </div>
                            ) : (
                                // New Customer Form
                                <div className="space-y-3 p-3 bg-slate-50 rounded-md border border-slate-200 animate-fade-in">
                                    <h4 className="font-semibold text-slate-700">Yeni Müşteri Detayları</h4>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <input type="text" placeholder="Ad Soyad" value={newCustomer.name} onChange={e => setNewCustomer(s => ({...s, name: e.target.value}))} className="w-full border-slate-300 rounded-md p-2 text-sm focus:ring-sky-500 focus:border-sky-500" />
                                        <input type="email" placeholder="E-posta" value={newCustomer.email} onChange={e => setNewCustomer(s => ({...s, email: e.target.value}))} className="w-full border-slate-300 rounded-md p-2 text-sm focus:ring-sky-500 focus:border-sky-500" />
                                        <input type="tel" placeholder="Telefon" value={newCustomer.phone} onChange={e => setNewCustomer(s => ({...s, phone: e.target.value}))} className="w-full border-slate-300 rounded-md p-2 text-sm focus:ring-sky-500 focus:border-sky-500" />
                                        <input type="text" placeholder="Adres (Sokak, Mahalle)" value={newCustomer.line1} onChange={e => setNewCustomer(s => ({...s, line1: e.target.value}))} className="md:col-span-2 w-full border-slate-300 rounded-md p-2 text-sm focus:ring-sky-500 focus:border-sky-500" />
                                        <select value={newCustomer.city} onChange={e => setNewCustomer(s => ({...s, city: e.target.value, district: ''}))} className="w-full border-slate-300 rounded-md p-2 text-sm focus:ring-sky-500 focus:border-sky-500">
                                            <option value="">İl Seçin</option>
                                            {CITIES.map(c => <option key={c} value={c}>{c}</option>)}
                                        </select>
                                        <select value={newCustomer.district} disabled={!newCustomer.city} onChange={e => setNewCustomer(s => ({...s, district: e.target.value}))} className="w-full border-slate-300 rounded-md p-2 text-sm disabled:bg-slate-100 focus:ring-sky-500 focus:border-sky-500">
                                            <option value="">İlçe Seçin</option>
                                            {(newCustomer.city && DISTRICTS[newCustomer.city] || []).map(d => <option key={d} value={d}>{d}</option>)}
                                        </select>
                                    </div>
                                    <div className="flex gap-2 pt-2">
                                        <button onClick={handleCreateNewCustomer} className="bg-emerald-600 text-white text-sm font-semibold px-4 py-2 rounded-md hover:bg-emerald-700">Müşteriyi Kaydet</button>
                                        <button onClick={() => setShowNewCustomerForm(false)} className="text-slate-600 text-sm px-4 py-2 rounded-md hover:bg-slate-200">İptal</button>
                                    </div>
                                </div>
                            )}
                            </>
                        ) : (
                            <div className="flex justify-between items-start bg-green-50 p-3 rounded-md border border-green-200">
                                <div>
                                    <p className="font-bold text-slate-800">{selectedCustomer.name}</p>
                                    <p className="text-sm text-slate-500">{selectedCustomer.email} | {selectedCustomer.phone}</p>
                                    {selectedCustomer.address && <p className="text-xs text-slate-500 mt-1">{selectedCustomer.address.line1}, {selectedCustomer.address.district}/{selectedCustomer.address.city}</p>}
                                </div>
                                <button onClick={() => setSelectedCustomer(null)} className="text-red-600 text-xs hover:underline font-semibold flex-shrink-0">Değiştir</button>
                            </div>
                        )}
                        </div>

                         {/* Ürün Ekleme */}
                        <div className="bg-white border border-slate-200 p-4 rounded-lg shadow-sm">
                            <h3 className="font-semibold text-blue-600 mb-3 flex items-center gap-2">
                                <PackageIcon className="w-6 h-6" color1="text-blue-200" color2="text-blue-600"/>
                                2. Ürünler
                            </h3>
                            <select value={productSearch} onChange={e => handleAddProduct(e.target.value)} className="w-full bg-white border border-slate-300 rounded-md p-2 text-sm focus:ring-sky-500 focus:border-sky-500">
                                <option value="">Bir ürün seçin...</option>
                                {products.filter(p => p.status === ProductStatus.Active).map(p => (
                                    <option key={p.id} value={p.id}>{p.name} - ₺{p.price.toFixed(2)} (Stok: {p.stock})</option>
                                ))}
                            </select>
                        </div>
                    </div>
                    
                    {/* Right Column: Summary */}
                    <div className="lg:col-span-2 bg-white border border-slate-200 p-4 rounded-lg shadow-sm">
                        <h3 className="font-semibold text-amber-600 mb-3 flex items-center gap-2">
                            <DocumentChartBarIcon className="w-6 h-6" color1="text-amber-200" color2="text-amber-600"/>
                            3. Sipariş Özeti
                        </h3>
                        <div className="space-y-4">
                             <div className="max-h-52 overflow-y-auto pr-2">
                                {orderItems.length > 0 ? (
                                    <table className="min-w-full text-sm">
                                        <tbody>
                                            {orderItems.map(item => (
                                                <tr key={item.product.id} className="border-b border-slate-200">
                                                    <td className="py-2 text-slate-800">{item.product.name}</td>
                                                    <td className="py-2 w-28">
                                                        <div className="flex items-center">
                                                            <button onClick={() => updateQuantity(item.product.id, item.quantity - 1)} className="w-6 h-6 bg-slate-200 rounded-l hover:bg-slate-300">-</button>
                                                            <span className="w-8 text-center bg-white border-y border-slate-200">{item.quantity}</span>
                                                            <button onClick={() => updateQuantity(item.product.id, item.quantity + 1)} className="w-6 h-6 bg-slate-200 rounded-r hover:bg-slate-300">+</button>
                                                        </div>
                                                    </td>
                                                    <td className="py-2 text-slate-600 text-right">₺{(item.product.price * item.quantity).toFixed(2)}</td>
                                                    <td className="py-2 pl-3 text-center"><button onClick={() => updateQuantity(item.product.id, 0)} className="text-red-500 hover:text-red-700 font-bold">&times;</button></td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                ) : (
                                    <div className="text-center text-slate-400 py-10">Sipariş boş.</div>
                                )}
                            </div>
                            <div className="space-y-2 text-sm border-t border-slate-200 pt-4">
                                <div className="flex justify-between items-center"><span>Ara Toplam:</span><span>₺{subtotal.toFixed(2)}</span></div>
                                <div className="flex items-center gap-2">
                                     <label htmlFor="campaign" className="flex-shrink-0">Kampanya:</label>
                                     <select id="campaign" value={selectedCampaignId} onChange={e => setSelectedCampaignId(e.target.value)} className="w-full bg-white border border-slate-300 rounded-md p-1.5 text-xs focus:ring-sky-500 focus:border-sky-500">
                                        <option value="">Kampanya Yok</option>
                                        {mockCampaigns.filter(c => c.status === 'Aktif').map(c => (
                                            <option key={c.id} value={c.id}>{c.name} (%{c.discountPercentage})</option>
                                        ))}
                                    </select>
                                </div>
                                {campaignDiscount > 0 && (
                                    <div className="flex justify-between items-center text-emerald-600">
                                        <span>Kampanya İndirimi:</span>
                                        <span>- ₺{campaignDiscount.toFixed(2)}</span>
                                    </div>
                                )}
                                <div className="border-t border-slate-200 pt-2 flex justify-between items-center font-bold text-lg">
                                    <span>TOPLAM:</span>
                                    <span className="text-emerald-600">₺{total.toFixed(2)}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="p-4 bg-white border-t border-slate-200 flex justify-end space-x-3 flex-shrink-0 rounded-b-xl">
                    <button type="button" onClick={onClose} className="bg-white border border-slate-300 text-slate-700 font-semibold py-2 px-4 rounded-md hover:bg-slate-50 transition-colors">İptal</button>
                    <button onClick={handleSubmit} disabled={!selectedCustomer || orderItems.length === 0} className="bg-emerald-600 text-white font-bold py-2 px-6 rounded-md hover:bg-emerald-700 disabled:bg-emerald-400 disabled:cursor-not-allowed transition-all duration-150 shadow-md hover:shadow-lg hover:scale-105">
                        Siparişi Oluştur
                    </button>
                </div>
            </div>
        </div>
    );
};

export default AddOrderModal;
