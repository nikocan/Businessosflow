import React from 'react';
import type { Page, Module, ModuleCategory } from '../types';
import { navigationData } from '../data/navigationData';
import { BuildingStorefrontIcon, HomeIcon, ArrowLeftOnRectangleIcon } from './common/Icons';

interface SidebarProps {
    activePage: Page;
    setActivePage: (page: Page) => void;
    toggleView: () => void;
    onGoHome: () => void;
    onLogout: () => void;
}

const NavItem: React.FC<{
    page: Page;
    activePage: Page;
    setActivePage: (page: Page) => void;
    icon: React.FC<{ className?: string }>;
    label: string;
}> = ({ page, activePage, setActivePage, icon: Icon, label }) => (
    <li>
        <button
            onClick={() => setActivePage(page)}
            className={`flex items-center w-full p-3 my-1 rounded-lg transition-all duration-200 group ${
                activePage === page 
                ? 'bg-sky-600 text-white shadow-md' 
                : 'text-slate-500 hover:bg-slate-100 hover:text-slate-900'
            }`}
        >
            <Icon className="h-6 w-6 flex-shrink-0" />
            <span className="hidden sm:inline sm:ml-4 text-sm font-medium">{label}</span>
        </button>
    </li>
);

const Sidebar: React.FC<SidebarProps> = ({ activePage, setActivePage, toggleView, onGoHome, onLogout }) => {
    
    const groupedModules = navigationData.reduce((acc, module) => {
        const { category } = module;
        if (!acc[category]) {
            acc[category] = [];
        }
        acc[category].push(module);
        return acc;
    }, {} as Record<ModuleCategory, Module[]>);
    
    const categoryOrder: ModuleCategory[] = [
        'Raporlama ve Analiz',
        'Müşteri',
        'Satış ve Pazarlama',
        'Tedarik Zinciri',
        'Sistem & Finans',
    ];

    return (
        <aside className="fixed top-0 left-0 h-full w-20 sm:w-64 bg-slate-50 border-r border-slate-200/80 z-30 transition-all duration-300 flex flex-col">
            <div className="flex items-center justify-center h-16 border-b border-slate-200/80 px-4 flex-shrink-0">
                 <button onClick={onGoHome} className="flex items-center justify-center p-2 rounded-lg transition-colors duration-200 hover:bg-slate-200">
                    <HomeIcon className="w-7 h-7 text-slate-600" />
                    <span className="hidden sm:inline text-sm font-bold text-slate-800 ml-3">Ana Ekran</span>
                 </button>
            </div>
            <nav className="p-2 mt-2 flex-grow overflow-y-auto">
                {categoryOrder.map(category => (
                    groupedModules[category] && (
                        <div key={category} className="mb-4">
                            <p className="hidden sm:block text-xs text-slate-400 font-semibold px-3 py-2">{category}</p>
                            <ul>
                                {groupedModules[category].map(item => (
                                    <NavItem 
                                        key={item.page} 
                                        page={item.page}
                                        label={item.label}
                                        icon={item.sidebarIcon}
                                        activePage={activePage} 
                                        setActivePage={setActivePage} 
                                    />
                                ))}
                            </ul>
                        </div>
                    )
                ))}
            </nav>
            <div className="p-4 mt-auto border-t border-slate-200/80 space-y-2">
                <button
                    onClick={toggleView}
                    className="flex items-center justify-center sm:justify-start w-full p-3 rounded-lg transition-all duration-200 group bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
                >
                    <BuildingStorefrontIcon className="h-6 w-6 flex-shrink-0" />
                    <span className="hidden sm:inline sm:ml-4 text-sm font-medium">B2B Portalı</span>
                </button>
                 <button
                    onClick={onLogout}
                    className="flex items-center justify-center sm:justify-start w-full p-3 rounded-lg transition-all duration-200 group bg-red-50 text-red-700 hover:bg-red-100"
                >
                    <ArrowLeftOnRectangleIcon className="h-6 w-6 flex-shrink-0" />
                    <span className="hidden sm:inline sm:ml-4 text-sm font-medium">Çıkış Yap</span>
                </button>
            </div>
        </aside>
    );
};

export default Sidebar;
