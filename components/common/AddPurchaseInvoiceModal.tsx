import React, { useState, useMemo } from 'react';
import { Supplier, Invoice, Product, InvoiceItem } from '../../types';

interface AddPurchaseInvoiceModalProps {
    onClose: () => void;
    onAddInvoice: (invoice: Omit<Invoice, 'invoiceType'>) => void;
    suppliers: Supplier[];
    products: Product[];
}

interface InvoiceItemForm {
    id: string; // for unique key in rendering
    productId?: string; // Can be a real ID or 'manual'
    productName: string;
    quantity: number;
    unitPrice: number;
    total: number;
}

const AddPurchaseInvoiceModal: React.FC<AddPurchaseInvoiceModalProps> = ({ onClose, onAddInvoice, suppliers, products }) => {
    const [supplierId, setSupplierId] = useState<string>('');
    const [issueDate, setIssueDate] = useState(new Date().toISOString().split('T')[0]);
    const [dueDate, setDueDate] = useState(() => {
        const date = new Date();
        date.setDate(date.getDate() + 30);
        return date.toISOString().split('T')[0];
    });
    const [items, setItems] = useState<InvoiceItemForm[]>([]);

    const handleAddItem = () => {
        setItems([...items, {
            id: `item-${Date.now()}`,
            productId: undefined,
            productName: '',
            quantity: 1,
            unitPrice: 0,
            total: 0,
        }]);
    };

    const handleProductSelection = (itemId: string, selectedProductId: string) => {
        setItems(currentItems => currentItems.map(item => {
            if (item.id === itemId) {
                const updatedItem = { ...item, quantity: 1 }; // Reset quantity on product change
                if (selectedProductId === 'manual') {
                    updatedItem.productId = 'manual';
                    updatedItem.productName = '';
                    updatedItem.unitPrice = 0;
                } else if (!selectedProductId) {
                    updatedItem.productId = undefined;
                    updatedItem.productName = '';
                    updatedItem.unitPrice = 0;
                } else {
                    const product = products.find(p => p.id === selectedProductId);
                    if (product) {
                        updatedItem.productId = product.id;
                        updatedItem.productName = product.name;
                        updatedItem.unitPrice = product.price; // Default to sales price, user can edit
                    }
                }
                updatedItem.total = updatedItem.quantity * updatedItem.unitPrice;
                return updatedItem;
            }
            return item;
        }));
    };

    const handleItemChange = (itemId: string, field: 'productName' | 'quantity' | 'unitPrice', value: string | number) => {
        setItems(currentItems => currentItems.map(item => {
            if (item.id === itemId) {
                const updatedItem = { ...item };
                if (field === 'productName') {
                    updatedItem.productName = String(value);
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
        const selectedSupplier = suppliers.find(s => s.id === supplierId);
        if (!selectedSupplier || items.length === 0) {
            alert("Lütfen bir tedarikçi seçin ve en az bir fatura kalemi ekleyin.");
            return;
        }

        const finalItems: InvoiceItem[] = items.map(({ id, productId, ...rest }) => ({
            ...rest,
            productId: productId === 'manual' || !productId ? 'N/A' : productId,
        }));

        const newInvoice: Omit<Invoice, 'invoiceType'> = {
            id: `ALIS-${Date.now()}`,
            customerName: selectedSupplier.name,
            issueDate,
            dueDate,
            items: finalItems,
            total: totalAmount,
            status: 'Bekliyor',
        };
        onAddInvoice(newInvoice);
    };

    const isFormValid = supplierId && items.length > 0 && items.every(i => i.quantity > 0 && ((i.productId && i.productId !== 'manual') || (i.productId === 'manual' && i.productName)));

    return (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4 animate-fade-in">
            <div className="bg-white rounded-xl border border-slate-200 w-full max-w-3xl shadow-2xl flex flex-col max-h-[90vh]">
                <div className="p-4 border-b border-slate-200 flex justify-between items-center">
                    <h2 className="text-xl font-bold">Yeni Alış Faturası Ekle</h2>
                    <button onClick={onClose} className="text-slate-400 hover:text-slate-800 text-2xl">&times;</button>
                </div>
                <form onSubmit={handleSubmit} className="flex-grow flex flex-col">
                    <div className="p-6 space-y-4 overflow-y-auto">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Tedarikçi*</label>
                                <select value={supplierId} onChange={(e) => setSupplierId(e.target.value)} required className="w-full bg-white border border-slate-300 rounded-md p-2 text-sm focus:ring-sky-500 focus:border-sky-500">
                                    <option value="" disabled>Tedarikçi Seçin</option>
                                    {suppliers.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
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
                                    <div key={item.id} className="grid grid-cols-12 gap-2 items-start bg-slate-50 p-2 rounded-md">
                                        <div className="col-span-5 space-y-1">
                                            <select
                                                value={item.productId || ''}
                                                onChange={(e) => handleProductSelection(item.id, e.target.value)}
                                                className="w-full bg-white border-slate-300 rounded-md p-1.5 text-xs focus:ring-sky-500 focus:border-sky-500"
                                            >
                                                <option value="" disabled>Ürün Seçin...</option>
                                                {products.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
                                                <option value="manual">Diğer (Manuel Giriş)</option>
                                            </select>
                                            {item.productId === 'manual' && (
                                                <input
                                                    type="text"
                                                    value={item.productName}
                                                    onChange={(e) => handleItemChange(item.id, 'productName', e.target.value)}
                                                    className="w-full bg-white border-slate-300 rounded-md p-1.5 text-xs animate-fade-in"
                                                    placeholder="Ürün/Hizmet Adı"
                                                    required
                                                />
                                            )}
                                        </div>
                                        <input 
                                            type="number" 
                                            value={item.quantity}
                                            onChange={(e) => handleItemChange(item.id, 'quantity', e.target.value)}
                                            className="col-span-2 border-slate-300 rounded-md p-1.5 text-xs text-center self-center"
                                            placeholder="Adet"
                                            required
                                            min="1"
                                        />
                                        <input 
                                            type="number"
                                            step="0.01"
                                            value={item.unitPrice}
                                            onChange={(e) => handleItemChange(item.id, 'unitPrice', e.target.value)}
                                            className="col-span-2 border-slate-300 rounded-md p-1.5 text-xs text-right self-center"
                                            placeholder="Birim Fiyat"
                                            required
                                            min="0"
                                        />
                                        <div className="col-span-2 text-right font-semibold text-sm self-center">₺{item.total.toFixed(2)}</div>
                                        <button type="button" onClick={() => handleRemoveItem(item.id)} className="col-span-1 text-red-500 hover:text-red-700 text-lg font-bold self-center">&times;</button>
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
                            <button type="submit" disabled={!isFormValid} className="bg-indigo-600 text-white font-semibold py-2 px-4 rounded-md hover:bg-indigo-700 disabled:bg-indigo-400 disabled:cursor-not-allowed transition-colors duration-150">
                                Faturayı Kaydet
                            </button>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AddPurchaseInvoiceModal;