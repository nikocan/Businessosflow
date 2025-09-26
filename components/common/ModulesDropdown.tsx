import React, { useState, Fragment } from 'react';
import { navigationData } from '../../data/navigationData';
import type { Module, Page, ModuleCategory } from '../../types';
import { ChevronDownIcon } from './Icons';

interface ModulesDropdownProps {
    setActivePage: (page: Page) => void;
    activeModule: Module;
}

const ModulesDropdown: React.FC<ModulesDropdownProps> = ({ setActivePage, activeModule }) => {
    const [isOpen, setIsOpen] = useState(false);

    const handleSelectModule = (page: Page) => {
        setActivePage(page);
        setIsOpen(false);
    };
    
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
        <div className="flex items-center">
             <button 
                onClick={() => setIsOpen(!isOpen)}
                className="flex items-center gap-4 p-2 rounded-lg hover:bg-slate-100 transition-colors"
            >
                <div className="flex items-center justify-center h-10 w-10 bg-blue-600 rounded-lg text-white font-bold text-lg shadow-md">
                    BO
                </div>
                <div>
                    <h1 className="text-lg font-bold text-slate-800">Modüller</h1>
                </div>
                 <ChevronDownIcon className={`h-5 w-5 text-slate-500 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
            </button>


            {isOpen && (
                <Fragment>
                    <div 
                        className="fixed inset-0 bg-black/10 z-40"
                        onClick={() => setIsOpen(false)}
                    ></div>
                    <div className="fixed top-20 left-1/2 -translate-x-1/2 bg-white rounded-2xl shadow-2xl z-50 p-6 overflow-y-auto max-h-[85vh] w-[800px] animate-fade-in">
                        <div className="grid grid-cols-2 gap-x-8 gap-y-6">
                            {categoryOrder.map(category => (
                                groupedModules[category] && (
                                    <div className="space-y-3" key={category}>
                                        <h3 className="text-sm font-semibold text-slate-500">{category}</h3>
                                        <div className="grid grid-cols-1 gap-1">
                                            {groupedModules[category].map(module => (
                                                <ModuleCard key={module.page} module={module} onSelect={handleSelectModule} />
                                            ))}
                                        </div>
                                    </div>
                                )
                            ))}
                        </div>
                    </div>
                </Fragment>
            )}
        </div>
    );
};

const ModuleCard: React.FC<{ module: Module, onSelect: (page: Page) => void }> = ({ module, onSelect }) => (
    <button 
        onClick={() => onSelect(module.page)}
        className="flex items-center gap-4 p-3 rounded-lg hover:bg-slate-100 text-left w-full transition-colors"
    >
        <div className="flex-shrink-0">
          <module.icon className="h-10 w-10" />
        </div>
        <div>
            <p className="font-semibold text-slate-800">{module.label}</p>
            <p className="text-sm text-slate-500">{module.description}</p>
        </div>
    </button>
);

export default ModulesDropdown;