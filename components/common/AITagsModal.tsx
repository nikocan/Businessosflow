import React, { useState, useCallback } from 'react';
import type { Product, StockMovement } from '../../types';
import { generateProductTags } from '../../services/geminiService';
import Spinner from './Spinner';
import { SparklesIcon } from './Icons';

interface AITagsModalProps {
    product: Product;
    movements: StockMovement[];
    onClose: () => void;
    onAddTags: (productId: string, tags: string[]) => void;
}

const AITagsModal: React.FC<AITagsModalProps> = ({ product, movements, onClose, onAddTags }) => {
    const [isLoading, setIsLoading] = useState(false);
    const [suggestedTags, setSuggestedTags] = useState<string[]>([]);
    const [selectedTags, setSelectedTags] = useState<string[]>([]);

    const handleGenerate = useCallback(async () => {
        setIsLoading(true);
        setSuggestedTags([]);
        setSelectedTags([]);
        const tags = await generateProductTags(product.description, movements);
        setSuggestedTags(tags);
        setIsLoading(false);
    }, [product.description, movements]);

    const toggleTagSelection = (tag: string) => {
        setSelectedTags(prev => 
            prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]
        );
    };

    const handleSubmit = () => {
        onAddTags(product.id, selectedTags);
    };

    return (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4 animate-fade-in">
            <div className="bg-white rounded-xl border border-slate-200 w-full max-w-3xl shadow-2xl flex flex-col max-h-[90vh]">
                <div className="p-4 border-b border-slate-200 flex justify-between items-center">
                    <h2 className="text-xl font-bold flex items-center gap-2 text-slate-800">
                        <SparklesIcon className="w-6 h-6 text-amber-500" />
                        AI Ürün Bilgi Paneli
                    </h2>
                    <button onClick={onClose} className="text-slate-400 hover:text-slate-800 text-2xl">&times;</button>
                </div>

                <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6 overflow-y-auto">
                    {/* Left Column: AI Tagger */}
                    <div className="space-y-4">
                        <h3 className="font-semibold text-sky-600">AI Etiket Önerileri</h3>
                        <div>
                            <p className="text-sm font-medium text-slate-500">Ürün</p>
                            <p className="font-semibold text-slate-800">{product.name}</p>
                        </div>
                        <div>
                            <p className="text-sm font-medium text-slate-500">Açıklama</p>
                            <p className="text-sm text-slate-600 bg-slate-50 p-2 rounded-md border border-slate-200 max-h-24 overflow-y-auto">{product.description}</p>
                        </div>
                        
                        {!suggestedTags.length && !isLoading && (
                            <button onClick={handleGenerate} className="w-full bg-sky-600 text-white font-semibold py-2 rounded-md hover:bg-sky-700 flex items-center justify-center gap-2 transition-transform duration-150 hover:scale-105">
                                <SparklesIcon className="w-5 h-5" />
                                Önerileri Oluştur
                            </button>
                        )}

                        {isLoading && (
                            <div className="flex justify-center items-center py-8">
                                <Spinner />
                            </div>
                        )}

                        {suggestedTags.length > 0 && (
                            <div>
                                <p className="text-sm font-medium text-slate-500 mb-2">Önerilen Etiketler (Seçmek için tıklayın)</p>
                                <div className="flex flex-wrap gap-2">
                                    {suggestedTags.map(tag => (
                                        <button 
                                            key={tag}
                                            onClick={() => toggleTagSelection(tag)}
                                            className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${selectedTags.includes(tag) ? 'bg-sky-600 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}`}
                                        >
                                            {tag}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Right Column: Stock History */}
                    <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
                        <h3 className="font-semibold text-sky-600 mb-3">Son Stok Hareketleri</h3>
                        <div className="space-y-2 max-h-80 overflow-y-auto pr-2">
                            {movements.length > 0 ? (
                                movements.map(movement => (
                                    <div key={movement.id} className="text-xs p-2 bg-white rounded-md border border-slate-200">
                                        <div className="flex justify-between items-center">
                                            <span className="font-medium text-slate-700">{new Date(movement.date).toLocaleDateString('tr-TR')}</span>
                                            <span className={`font-bold px-2 py-0.5 rounded-full text-xs ${movement.type === 'Giriş' ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'}`}>
                                                {movement.type} ({movement.quantity})
                                            </span>
                                        </div>
                                        <p className="text-slate-600 mt-1 text-xs">
                                            <span className="text-slate-400">Neden:</span> {movement.reason}
                                        </p>
                                    </div>
                                ))
                            ) : (
                                <p className="text-center text-xs text-slate-500 py-4">Bu ürün için stok hareketi bulunmuyor.</p>
                            )}
                        </div>
                    </div>
                </div>

                <div className="p-4 bg-slate-50 border-t border-slate-200 flex justify-end space-x-3 mt-auto">
                    <button type="button" onClick={onClose} className="bg-white border border-slate-300 text-slate-700 font-semibold py-2 px-4 rounded-md hover:bg-slate-50">İptal</button>
                    <button onClick={handleSubmit} disabled={selectedTags.length === 0} className="bg-sky-600 text-white font-semibold py-2 px-4 rounded-md hover:bg-sky-700 disabled:bg-sky-400 disabled:cursor-not-allowed transition-colors duration-150">
                        Seçilenleri Ekle
                    </button>
                </div>
            </div>
        </div>
    );
};

export default AITagsModal;