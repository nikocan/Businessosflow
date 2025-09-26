import React, { useState } from 'react';
import type { MarketingAsset } from '../../types';
import { MarketingAssetStatus } from '../../types';
import { generateMarketingIdea } from '../../services/geminiService';
import Spinner from './Spinner';
import { SparklesIcon } from './Icons';

interface AddIdeaModalProps {
    onClose: () => void;
    onAddIdea: (idea: MarketingAsset) => void;
}

const AddIdeaModal: React.FC<AddIdeaModalProps> = ({ onClose, onAddIdea }) => {
    const [formData, setFormData] = useState<Partial<MarketingAsset>>({
        title: '',
        type: 'Görsel',
        platform: 'Instagram',
        content: '',
    });
    const [aiPrompt, setAiPrompt] = useState('');
    const [isGenerating, setIsGenerating] = useState(false);

    const handleChange = (field: keyof typeof formData, value: string) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    const handleGenerateWithAI = async () => {
        if (!aiPrompt) return;
        setIsGenerating(true);
        const result = await generateMarketingIdea(aiPrompt);
        setFormData(prev => ({ ...prev, ...result }));
        setIsGenerating(false);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!formData.title) return;

        const newIdea: MarketingAsset = {
            id: `MA-${Date.now()}`,
            title: formData.title,
            type: formData.type || 'Görsel',
            platform: formData.platform || 'Genel',
            status: MarketingAssetStatus.Idea,
            content: formData.content,
        };
        onAddIdea(newIdea);
    };

    const isFormValid = formData.title && formData.type && formData.platform;

    return (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4 animate-fade-in">
            <div className="bg-white rounded-xl border border-slate-200 w-full max-w-2xl shadow-2xl">
                <div className="p-4 border-b border-slate-200 flex justify-between items-center">
                    <h2 className="text-xl font-bold text-slate-800">Yeni Pazarlama Fikri Ekle</h2>
                    <button onClick={onClose} className="text-slate-400 hover:text-slate-800 text-2xl">&times;</button>
                </div>
                <form onSubmit={handleSubmit}>
                    <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6 max-h-[70vh] overflow-y-auto">
                        {/* Manual Form */}
                        <div className="space-y-4">
                            <h3 className="font-semibold text-slate-700">Manuel Olarak Ekle</h3>
                             <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Başlık*</label>
                                <input
                                    type="text"
                                    value={formData.title}
                                    onChange={(e) => handleChange('title', e.target.value)}
                                    required
                                    className="w-full bg-white border border-slate-300 rounded-md p-2 text-sm focus:ring-sky-500 focus:border-sky-500"
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1">Tür*</label>
                                    <select value={formData.type} onChange={(e) => handleChange('type', e.target.value)} className="w-full bg-white border border-slate-300 rounded-md p-2 text-sm focus:ring-sky-500 focus:border-sky-500">
                                        <option>Görsel</option>
                                        <option>Video</option>
                                        <option>Metin</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1">Platform*</label>
                                    <select value={formData.platform} onChange={(e) => handleChange('platform', e.target.value)} className="w-full bg-white border border-slate-300 rounded-md p-2 text-sm focus:ring-sky-500 focus:border-sky-500">
                                        <option>Instagram</option>
                                        <option>Facebook</option>
                                        <option>TikTok</option>
                                        <option>Genel</option>
                                    </select>
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Açıklama / Fikir</label>
                                <textarea
                                    value={formData.content}
                                    onChange={(e) => handleChange('content', e.target.value)}
                                    rows={4}
                                    className="w-full bg-white border border-slate-300 rounded-md p-2 text-sm focus:ring-sky-500 focus:border-sky-500"
                                />
                            </div>
                        </div>

                        {/* AI Generation */}
                        <div className="space-y-4 bg-sky-50 p-4 rounded-lg border border-sky-200">
                            <h3 className="font-semibold text-sky-700 flex items-center gap-2"><SparklesIcon className="w-5 h-5"/> Yapay Zeka ile Oluştur</h3>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Fikrinizi Anlatın</label>
                                 <textarea
                                    value={aiPrompt}
                                    onChange={(e) => setAiPrompt(e.target.value)}
                                    rows={4}
                                    placeholder="Örn: Yeni C vitamini serumumuz için genç kitleye yönelik bir Instagram Reels fikri."
                                    className="w-full bg-white border border-slate-300 rounded-md p-2 text-sm focus:ring-sky-500 focus:border-sky-500"
                                />
                            </div>
                            <button
                                type="button"
                                onClick={handleGenerateWithAI}
                                disabled={!aiPrompt || isGenerating}
                                className="w-full bg-sky-600 text-white font-semibold py-2 px-4 rounded-md hover:bg-sky-700 disabled:bg-sky-400 flex items-center justify-center gap-2"
                            >
                                {isGenerating ? <Spinner size="sm" /> : <SparklesIcon className="w-5 h-5" />}
                                {isGenerating ? 'Oluşturuluyor...' : 'Fikir Oluştur'}
                            </button>
                        </div>
                    </div>
                    <div className="p-4 bg-slate-50 border-t border-slate-200 flex justify-end space-x-3">
                        <button type="button" onClick={onClose} className="bg-white border border-slate-300 text-slate-700 font-semibold py-2 px-4 rounded-md hover:bg-slate-50">İptal</button>
                        <button type="submit" disabled={!isFormValid} className="bg-emerald-600 text-white font-semibold py-2 px-4 rounded-md hover:bg-emerald-700 disabled:bg-emerald-400">
                            Fikri Ekle
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AddIdeaModal;
