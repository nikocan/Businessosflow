import React from 'react';

const TotalRevenueWidget: React.FC = () => {
    return (
        <div className="bg-white/90 backdrop-blur-lg p-6 rounded-3xl border border-white/50 shadow-md flex flex-col justify-between">
            <div>
                <div className="flex justify-between items-center">
                    <p className="text-sm font-medium text-slate-600">Toplam Gelir</p>
                    <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center text-green-600 font-bold text-sm">
                        $
                    </div>
                </div>
                <p className="text-4xl font-bold text-slate-800 mt-2">$32,500</p>
            </div>
            <div className="flex items-center text-emerald-600 font-semibold text-sm mt-4">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5 mr-1">
                    <path fillRule="evenodd" d="M10 17a.75.75 0 01-.75-.75V5.612L6.22 8.78a.75.75 0 11-1.06-1.06l4.25-4.25a.75.75 0 011.06 0l4.25 4.25a.75.75 0 11-1.06 1.06L10.75 5.612V16.25A.75.75 0 0110 17z" clipRule="evenodd" />
                </svg>
                <span>115.2%</span>
            </div>
        </div>
    );
};

export default TotalRevenueWidget;
