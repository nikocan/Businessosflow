import React, { useState } from 'react';
import { generateSocialMediaPost } from '../../services/geminiService';
import Spinner from './Spinner';
import { SparklesIcon } from './Icons';
import { MarketingAsset } from '../../types';

interface GeneratedPost {
    caption: string;
    hashtags: string[];
    imagePrompt: string;
    imageBase64: string;
}

interface AIPostGeneratorModalProps {
    onClose: () => void;
    onSaveAsset: (post: GeneratedPost) => void;
}

const AIPostGeneratorModal: React.FC<AIPostGeneratorModalProps> = ({ onClose, onSaveAsset }) => {
    const [prompt, setPrompt] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [result, setResult] = useState<GeneratedPost | null>(null);
    const [error, setError] = useState('');

    const handleGenerate = async () => {
        if (!prompt) return;
        setIsLoading(true);
        setError('');
        setResult(null);
        try {
            const response = await generateSocialMediaPost(prompt);
            if (!response.imageBase64) {
                throw new Error('Görsel oluşturulamadı. Lütfen API anahtarınızı kontrol edin veya tekrar deneyin.');
            }
            setResult(response);
        } catch (e: any) {
            setError(e.message || 'Gönderi oluşturulurken bir hata oluştu. Lütfen tekrar deneyin.');
            console.error(e);
        }
        setIsLoading(false);
    };

    const handleSave = () => {
        if (!result) return;
        onSaveAsset(result);
        onClose();
    };

    return (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4 animate-fade-in">
            <div className="bg-white rounded-xl border border-slate-200 w-full max-w-4xl shadow-2xl flex flex-col max-h-[90vh]">
                <div className="p-4 border-b border-slate-200 flex justify-between items-center">
                    <h2 className="text-xl font-bold flex items-center gap-2 text-slate-800">
                        <SparklesIcon className="w-6 h-6 text-amber-500" />
                        Yapay Zeka ile Sosyal Medya Gönderisi Oluştur
                    </h2>
                    <button onClick={onClose} className="text-slate-400 hover:text-slate-800 text-2xl">&times;</button>
                </div>

                <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6 overflow-y-auto">
                    {/* Left Column: Input & Controls */}
                    <div className="space-y-4">
                        <h3 className="font-semibold text-sky-600">1. Fikrinizi Girin</h3>
                        <textarea
                            value={prompt}
                            onChange={(e) => setPrompt(e.target.value)}
                            rows={5}
                            placeholder="Örn: Cilt lekeleri için geliştirdiğimiz yeni C vitamini serumumuzun lansmanı için dikkat çekici bir gönderi hazırla."
                            className="w-full bg-white border border-slate-300 rounded-md p-3 text-sm focus:ring-sky-500 focus:border-sky-500"
                        />
                        <button
                            onClick={handleGenerate}
                            disabled={!prompt || isLoading}
                            className="w-full bg-sky-600 text-white font-semibold py-2.5 rounded-md hover:bg-sky-700 disabled:bg-sky-400 flex items-center justify-center gap-2 transition-transform duration-150 hover:scale-105"
                        >
                            {isLoading ? <Spinner size="sm" /> : <SparklesIcon className="w-5 h-5" />}
                            {isLoading ? 'Oluşturuluyor...' : 'Gönderi Oluştur'}
                        </button>
                         {error && <p className="text-sm text-red-600 text-center">{error}</p>}
                    </div>

                    {/* Right Column: Output */}
                    <div className="space-y-4 bg-slate-50 p-4 rounded-lg border border-slate-200">
                        <h3 className="font-semibold text-sky-600">2. Oluşturulan İçerik</h3>
                        {isLoading ? (
                            <div className="flex flex-col items-center justify-center h-full text-slate-500">
                                <Spinner />
                                <p className="mt-2 text-sm">Yapay zeka içeriği hazırlıyor...</p>
                            </div>
                        ) : result ? (
                            <div className="space-y-4 animate-fade-in">
                                <div>
                                    <p className="text-xs font-semibold text-slate-500 mb-1">GÖRSEL</p>
                                    <img src={`data:image/jpeg;base64,${result.imageBase64}`} alt="AI generated content" className="w-full aspect-square object-cover rounded-lg border border-slate-200" />
                                </div>
                                 <div>
                                    <p className="text-xs font-semibold text-slate-500 mb-1">AÇIKLAMA</p>
                                    <p className="text-sm bg-white p-2 rounded-md border border-slate-200">{result.caption}</p>
                                </div>
                                 <div>
                                    <p className="text-xs font-semibold text-slate-500 mb-1">HASHTAG'LER</p>
                                     <p className="text-sm text-sky-700 bg-sky-50 p-2 rounded-md border border-sky-100">#{result.hashtags.join(' #')}</p>
                                </div>
                                 <div>
                                    <p className="text-xs font-semibold text-slate-500 mb-1">GÖRSEL İSTEMİ (PROMPT)</p>
                                    <p className="text-xs text-slate-600 bg-white p-2 rounded-md border border-slate-200">{result.imagePrompt}</p>
                                </div>
                            </div>
                        ) : (
                            <div className="flex items-center justify-center h-full text-slate-500 text-sm">
                                Sonuçlar burada görünecek.
                            </div>
                        )}
                    </div>
                </div>

                <div className="p-4 bg-slate-50 border-t border-slate-200 flex justify-end space-x-3 mt-auto">
                    <button type="button" onClick={onClose} className="bg-white border border-slate-300 text-slate-700 font-semibold py-2 px-4 rounded-md hover:bg-slate-50">Kapat</button>
                    <button onClick={handleSave} disabled={!result} className="bg-emerald-600 text-white font-semibold py-2 px-4 rounded-md hover:bg-emerald-700 disabled:bg-emerald-400 disabled:cursor-not-allowed transition-colors duration-150">
                        Varlık Olarak Kaydet
                    </button>
                </div>
            </div>
        </div>
    );
};

export default AIPostGeneratorModal;
