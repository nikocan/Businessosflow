
import React, { useState } from 'react';
import { Product, StockMovement, StockMovementType } from '../../types';
import { ArrowsRightLeftIcon } from './Icons';

interface StockMovementModalProps {
    product: Product;
    onClose: () => void;
    onSave: (movement: Omit<StockMovement, 'id' | 'date' | 'user'>) => void;
}

const StockMovementModal: React.FC<StockMovementModalProps> = ({ product, onClose, onSave }) => {
    const [type, setType] = useState<StockMovementType>(StockMovementType.In);
    const [quantity, setQuantity] = useState(1);
    const [reason, setReason] = useState('');
    
    const isGiris = type === StockMovementType.In;

    const reasons = isGiris 
        ? ['Yeni Mal Alımı', 'Üretimden Giriş', 'İade', 'Sayım Düzeltme']
        : ['Satış', 'Hasarlı Ürün', 'Sayım Düzeltme', 'Numune'];

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (quantity > 0 && reason) {
            onSave({
                productId: product.id,
                type,
                quantity,
                reason,
            });
        }
    };

    return (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4 animate-fade-in">
            <div className="bg-white rounded-xl border border-slate-200 w-full max-w-lg shadow-2xl">
                <div className="p-4 border-b border-slate-200 flex justify-between items-center">
                    <h2 className="text-xl font-bold flex items-center gap-2">
                        <ArrowsRightLeftIcon className="w-6 h-6 text-sky-600" />
                        Stok Hareketi Ekle
                    </h2>
                    <button onClick={onClose} className="text-slate-400 hover:text-slate-800 text-2xl">&times;</button>
                </div>
                <form onSubmit={handleSubmit}>
                    <div className="p-6 space-y-4">
                        <div>
                            <p className="text-sm font-medium text-slate-500">Ürün</p>
                            <p className="font-semibold text-slate-800">{product.name} <span className="text-xs text-slate-400 font-normal">(Mevcut Stok: {product.stock})</span></p>
                        </div>
                        <div>
                            <label className="text-sm font-medium text-slate-700 mb-2 block">İşlem Türü</label>
                            <div className="flex gap-2">
                                <button type="button" onClick={() => { setType(StockMovementType.In); setReason(''); }} className={`flex-1 p-3 rounded-lg border-2 text-center font-semibold transition-colors ${isGiris ? 'bg-emerald-50 border-emerald-500 text-emerald-700' : 'bg-slate-50 border-slate-200 hover:border-slate-300'}`}>Stok Girişi</button>
                                <button type="button" onClick={() => { setType(StockMovementType.Out); setReason(''); }} className={`flex-1 p-3 rounded-lg border-2 text-center font-semibold transition-colors ${!isGiris ? 'bg-red-50 border-red-500 text-red-700' : 'bg-slate-50 border-slate-200 hover:border-slate-300'}`}>Stok Çıkışı</button>
                            </div>
                        </div>
                         <div>
                            <label htmlFor="quantity" className="block text-sm font-medium text-slate-700 mb-1">Miktar</label>
                            <input
                                id="quantity"
                                type="number"
                                value={quantity}
                                onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                                min="1"
                                required
                                className="w-full bg-white border border-slate-300 rounded-md p-2 text-sm text-slate-700 focus:ring-sky-500 focus:border-sky-500"
                            />
                        </div>
                        <div>
                            <label htmlFor="reason" className="block text-sm font-medium text-slate-700 mb-1">Neden</label>
                             <select
                                id="reason"
                                value={reason}
                                onChange={(e) => setReason(e.target.value)}
                                required
                                className="w-full bg-white border border-slate-300 rounded-md p-2 text-sm text-slate-700 focus:ring-sky-500 focus:border-sky-500"
                            >
                                <option value="" disabled>Bir neden seçin...</option>
                                {reasons.map(r => <option key={r} value={r}>{r}</option>)}
                            </select>
                        </div>
                    </div>
                    <div className="p-4 bg-slate-50 border-t border-slate-200 flex justify-end space-x-3">
                        <button type="button" onClick={onClose} className="bg-white border border-slate-300 text-slate-700 font-semibold py-2 px-4 rounded-md hover:bg-slate-50">İptal</button>
                        <button type="submit" disabled={!reason || quantity <= 0} className="bg-sky-600 text-white font-semibold py-2 px-4 rounded-md hover:bg-sky-700 disabled:bg-sky-400 disabled:cursor-not-allowed transition-colors duration-150">
                            Hareketi Kaydet
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default StockMovementModal;