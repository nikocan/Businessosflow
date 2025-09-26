import React from 'react';

const TopBar: React.FC = () => {
    return (
        <header className="flex-shrink-0 flex items-center justify-between p-4 h-20">
            <h1 className="text-2xl font-bold text-slate-800">BusinessOS</h1>
            
            <div className="flex-grow flex justify-center px-8">
                <div className="relative w-full max-w-md">
                    <input 
                        type="text" 
                        placeholder="Ara" 
                        className="w-full bg-slate-100/80 border border-transparent focus:bg-white focus:border-slate-300/70 focus:ring-2 focus:ring-sky-300/50 rounded-xl py-2.5 px-4 pl-10 text-sm transition-all duration-200 outline-none"
                    />
                     <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
                    </svg>
                </div>
            </div>

            <div className="flex items-center gap-4 text-slate-600">
                <button className="hover:text-slate-900 transition-colors p-2 rounded-full hover:bg-slate-200/50">
                     <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M14.857 17.082a23.848 23.848 0 005.454-1.31A8.967 8.967 0 0118 9.75v-.7V9A6 6 0 006 9v.75a8.967 8.967 0 01-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 01-5.714 0m5.714 0a3 3 0 11-5.714 0" />
                    </svg>
                </button>
                 <button className="hover:text-slate-900 transition-colors p-2 rounded-full hover:bg-slate-200/50">
                     <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-7 h-7">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M17.982 18.725A7.488 7.488 0 0012 15.75a7.488 7.488 0 00-5.982 2.975m11.963 0a9 9 0 10-11.963 0m11.963 0A8.966 8.966 0 0112 21a8.966 8.966 0 01-5.982-2.275M15 9.75a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                </button>
            </div>
        </header>
    );
};

export default TopBar;
