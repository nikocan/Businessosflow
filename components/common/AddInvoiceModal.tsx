import React, { useState, useMemo } from 'react';
import { Bayi, Product, Invoice, InvoiceItem, ProductStatus } from '../../types';

interface AddInvoiceModalProps {
    onClose: () => void;
    onAddInvoice: (invoice: Omit<Invoice, 'invoiceType'>) => void;
    bayiler: Bayi[];
    products: Product[];
}

interface InvoiceItemForm extends InvoiceItem {
    id: string; // for unique key in rendering
}

const AddInvoiceModal: React.FC<AddInvoiceModalProps> = ({ onClose, onAddInvoice, bayiler, products }) => {
    const [bayiId, setBayiId] = useState<string>('');
    const [issueDate, setIssueDate] = useState(new Date().toISOString().split('T')[0]);
    const [dueDate, setDueDate] = useState(() => {
        const date = new Date();
        date.setDate(date.getDate() + 30);
        return date.toISOString().split('T')[0];
    });
    const [items, setItems] = useState<InvoiceItemForm[]>([]);

    const handleAddItem = () => {
        const availableProducts = products.filter(p => p.status === ProductStatus.Active && !items.some(i => i.productId === p.id));
        if (availableProducts.length === 0) return;
        
        const firstProduct = availableProducts[0];
        setItems([...items, {
            id: `item-${Date.now()}`,
            productId: firstProduct.id,
            productName: firstProduct.name,
            quantity: 1,
            unitPrice: firstProduct.price,
            total: firstProduct.price,
        }]);
    };

    const handleItemChange = (itemId: string, field: 'productId' | 'quantity' | 'unitPrice', value: string | number) => {
        setItems(currentItems => currentItems.map(item => {
            if (item.id === itemId) {
                const updatedItem = { ...item };
                if (field === 'productId') {
                    const product = products.find(p => p.id === value);
                    if (product) {
                        updatedItem.productId = product.id;
                        updatedItem.productName = product.name;
                        updatedItem.unitPrice = product.price;
                    }
                } else if (field === 'quantity') {
                    updatedItem.quantity = Math.max(0, Number(value));
                } else if (field === 'unitPrice') {
                    updatedItem.unitPrice = Math.max(0, Number(value));
                }
                updatedItem.total = updatedItem.quantity * updatedItem.unitPrice;
                return updatedItem;
            }
            return item;
        }));
    };
    
    const handleRemoveItem = (itemId: string) => {
        setItems(items.filter(item => item.id !== itemId));
    };

    const totalAmount = useMemo(() => {
        return items.reduce((sum, item) => sum + item.total, 0);
    }, [items]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const selectedBayi = bayiler.find(b => b.id === bayiId);
        if (!selectedBayi || items.length === 0) {
            alert("Lütfen bir bayi seçin ve en az bir fatura kalemi ekleyin.");
            return;
        }

        const newInvoice: Omit<Invoice, 'invoiceType'> = {
            id: `INV-${Date.now()}`,
            bayiId,
            customerName: selectedBayi.name,
            issueDate,
            dueDate,
            items: items.map(({ id, ...rest }) => rest), // remove temporary id
            total: totalAmount,
            status: 'Bekliyor',
        };
        onAddInvoice(newInvoice);
    };

    const isFormValid = bayiId && items.length > 0 && items.every(i => i.quantity > 0);

    return (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4 animate-fade-in">
            <div className="bg-white rounded-xl border border-slate-200 w-full max-w-3xl shadow-2xl flex flex-col max-h-[90vh]">
                <div className="p-4 border-b border-slate-200 flex justify-between items-center">
                    <h2 className="text-xl font-bold">Yeni Satış Faturası Oluştur</h2>
                    <button onClick={onClose} className="text-slate-400 hover:text-slate-800 text-2xl">&times;</button>
                </div>
                <form onSubmit={handleSubmit} className="flex-grow flex flex-col">
                    <div className="p-6 space-y-4 overflow-y-auto">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Bayi*</label>
                                <select value={bayiId} onChange={(e) => setBayiId(e.target.value)} required className="w-full bg-white border border-slate-300 rounded-md p-2 text-sm focus:ring-sky-500 focus:border-sky-500">
                                    <option value="" disabled>Bayi Seçin</option>
                                    {bayiler.map(b => <option key={b.id} value={b.id}>{b.name}</option>)}
                                </select>
                            </div>
                             <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Fatura Tarihi*</label>
                                <input type="date" value={issueDate} onChange={e => setIssueDate(e.target.value)} required className="w-full bg-white border border-slate-300 rounded-md p-2 text-sm focus:ring-sky-500 focus:border-sky-500" />
                            </div>
                             <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Vade Tarihi*</label>
                                <input type="date" value={dueDate} onChange={e => setDueDate(e.target.value)} required className="w-full bg-white border border-slate-300 rounded-md p-2 text-sm focus:ring-sky-500 focus:border-sky-500" />
                            </div>
                        </div>

                        {/* Invoice Items */}
                        <div className="pt-4">
                            <h3 className="font-semibold text-slate-700">Fatura Kalemleri</h3>
                            <div className="mt-2 space-y-2">
                                {items.map((item) => (
                                    <div key={item.id} className="grid grid-cols-12 gap-2 items-center bg-slate-50 p-2 rounded-md">
                                        <select 
                                            value={item.productId} 
                                            onChange={(e) => handleItemChange(item.id, 'productId', e.target.value)}
                                            className="col-span-5 bg-white border-slate-300 rounded-md p-1.5 text-xs focus:ring-sky-500 focus:border-sky-500"
                                        >
                                            {products.filter(p => p.status === ProductStatus.Active).map(p => (
                                                <option key={p.id} value={p.id} disabled={items.some(i => i.productId === p.id && i.id !== item.id)}>
                                                    {p.name}
                                                </option>
                                            ))}
                                        </select>
                                        <input 
                                            type="number" 
                                            value={item.quantity}
                                            onChange={(e) => handleItemChange(item.id, 'quantity', e.target.value)}
                                            className="col-span-2 border-slate-300 rounded-md p-1.5 text-xs text-center"
                                            placeholder="Adet"
                                        />
                                        <input 
                                            type="number"
                                            step="0.01"
                                            value={item.unitPrice}
                                            onChange={(e) => handleItemChange(item.id, 'unitPrice', e.target.value)}
                                            className="col-span-2 border-slate-300 rounded-md p-1.5 text-xs text-right"
                                            placeholder="Birim Fiyat"
                                        />
                                        <div className="col-span-2 text-right font-semibold text-sm">₺{item.total.toFixed(2)}</div>
                                        <button type="button" onClick={() => handleRemoveItem(item.id)} className="col-span-1 text-red-500 hover:text-red-700 text-lg font-bold">&times;</button>
                                    </div>
                                ))}
                            </div>
                             <button 
                                type="button" 
                                onClick={handleAddItem}
                                className="mt-3 text-sm font-semibold text-sky-600 bg-sky-100 hover:bg-sky-200 px-3 py-1.5 rounded-md"
                            >
                                + Kalem Ekle
                            </button>
                        </div>
                    </div>
                    
                    <div className="mt-auto p-4 bg-slate-50 border-t border-slate-200 flex justify-between items-center">
                        <div className="text-xl font-bold">
                            <span>Genel Toplam: </span>
                            <span className="text-emerald-600">₺{totalAmount.toFixed(2)}</span>
                        </div>
                        <div className="flex space-x-3">
                            <button type="button" onClick={onClose} className="bg-white border border-slate-300 text-slate-700 font-semibold py-2 px-4 rounded-md hover:bg-slate-50">İptal</button>
                            <button type="submit" disabled={!isFormValid} className="bg-sky-600 text-white font-semibold py-2 px-4 rounded-md hover:bg-sky-700 disabled:bg-sky-400 disabled:cursor-not-allowed transition-colors duration-150">
                                Faturayı Kaydet
                            </button>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AddInvoiceModal;