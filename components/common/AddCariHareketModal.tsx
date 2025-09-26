import React, { useState } from 'react';
import { Bayi, CariHareket } from '../../types';

interface AddCariHareketModalProps {
    bayi: Bayi;
    onClose: () => void;
    onSave: (hareket: Omit<CariHareket, 'id' | 'date' | 'bayiId'>) => void;
}

const AddCariHareketModal: React.FC<AddCariHareketModalProps> = ({ bayi, onClose, onSave }) => {
    const [type, setType] = useState<'Tahsilat' | 'Borç'>('Tahsilat');
    const [amount, setAmount] = useState(0);
    const [description, setDescription] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (amount > 0 && description) {
            onSave({
                type,
                amount,
                description,
            });
        }
    };
    
    return (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4 animate-fade-in">
            <div className="bg-white rounded-xl border border-slate-200 w-full max-w-lg shadow-2xl">
                <div className="p-4 border-b border-slate-200 flex justify-between items-center">
                    <h2 className="text-xl font-bold">Cari İşlem Ekle</h2>
                    <button onClick={onClose} className="text-slate-400 hover:text-slate-800 text-2xl">&times;</button>
                </div>
                <form onSubmit={handleSubmit}>
                    <div className="p-6 space-y-4">
                        <div>
                            <p className="text-sm font-medium text-slate-500">Bayi</p>
                            <p className="font-semibold text-slate-800">{bayi.name}</p>
                        </div>
                         <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">İşlem Türü</label>
                            <select value={type} onChange={(e) => setType(e.target.value as any)} className="w-full bg-white border border-slate-300 rounded-md p-2 text-sm focus:ring-sky-500 focus:border-sky-500">
                                <option value="Tahsilat">Tahsilat (Alacak)</option>
                                <option value="Borç">Borç (Fatura vb.)</option>
                            </select>
                        </div>
                        <div>
                            <label htmlFor="amount" className="block text-sm font-medium text-slate-700 mb-1">Tutar (₺)</label>
                            <input id="amount" type="number" value={amount} onChange={(e) => setAmount(Number(e.target.value))} required min="0.01" step="0.01" className="w-full bg-white border border-slate-300 rounded-md p-2 text-sm focus:ring-sky-500 focus:border-sky-500" />
                        </div>
                        <div>
                            <label htmlFor="description" className="block text-sm font-medium text-slate-700 mb-1">Açıklama</label>
                            <input id="description" type="text" value={description} onChange={(e) => setDescription(e.target.value)} required className="w-full bg-white border border-slate-300 rounded-md p-2 text-sm focus:ring-sky-500 focus:border-sky-500" />
                        </div>
                    </div>
                    <div className="p-4 bg-slate-50 border-t border-slate-200 flex justify-end space-x-3">
                        <button type="button" onClick={onClose} className="bg-white border border-slate-300 text-slate-700 font-semibold py-2 px-4 rounded-md hover:bg-slate-50">İptal</button>
                        <button type="submit" disabled={!amount || !description} className="bg-sky-600 text-white font-semibold py-2 px-4 rounded-md hover:bg-sky-700 disabled:bg-sky-400">
                            Kaydet
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AddCariHareketModal;