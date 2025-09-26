import React from 'react';
import type { Bayi } from '../../types';

interface B2BHeaderProps {
    bayi: Bayi;
    toggleView: () => void;
    onLogout: () => void;
}

const B2BHeader: React.FC<B2BHeaderProps> = ({ bayi, toggleView, onLogout }) => {
    return (
        <header className="sticky top-0 bg-white/80 backdrop-blur-md border-b border-slate-200 z-20 shadow-sm">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    {/* Left Side: Logo and Dealer Name */}
                    <div className="flex items-center gap-4">
                        <div className="bg-blue-600 p-2 rounded-lg shadow-md">
                            <span className="font-bold text-white text-lg">B2B</span>
                        </div>
                        <div>
                            <p className="text-sm font-bold text-slate-800 hidden sm:block">{bayi.name}</p>
                            <p className="text-xs text-slate-500 hidden sm:block">{bayi.bayiTipi}</p>
                        </div>
                    </div>

                    {/* Center: Financial Info */}
                    <div className="hidden md:flex items-center gap-6 text-sm">
                         <div>
                            <span className="text-slate-500">Güncel Bakiye: </span>
                             <span className={`font-bold ${bayi.bakiye < 0 ? 'text-red-600' : 'text-emerald-600'}`}>
                                ₺{Math.abs(bayi.bakiye).toLocaleString('tr-TR', { minimumFractionDigits: 2 })}
                             </span>
                        </div>
                         <div>
                            <span className="text-slate-500">Kredi Limiti: </span>
                            <span className="font-bold text-slate-700">₺{bayi.krediLimiti.toLocaleString('tr-TR', { minimumFractionDigits: 2 })}</span>
                        </div>
                    </div>

                    {/* Right Side: Actions */}
                    <div className="flex items-center gap-2">
                        <button
                            onClick={toggleView}
                            className="bg-slate-100 text-slate-700 font-semibold py-2 px-3 rounded-md hover:bg-slate-200 text-xs sm:text-sm"
                        >
                            Yönetim Paneline Dön
                        </button>
                        <button
                            onClick={onLogout}
                            className="bg-red-500 text-white font-semibold py-2 px-3 rounded-md hover:bg-red-600 text-xs sm:text-sm"
                        >
                            Çıkış Yap
                        </button>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default B2BHeader;