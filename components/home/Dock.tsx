import React from 'react';
import { Page } from '../../types';
import { dockNavigationData } from '../../data/navigationData';

interface DockProps {
    onOpenApp: (page: Page) => void;
}

const DockIcon: React.FC<{ icon: React.FC<React.SVGProps<SVGSVGElement>>, onClick: () => void, label: string }> = ({ icon: Icon, onClick, label }) => (
    <button onClick={onClick} className="group transition-transform duration-200 ease-out hover:-translate-y-2 active:scale-90" aria-label={label}>
        <div className="w-16 h-16 rounded-[22px] flex items-center justify-center overflow-hidden">
            <Icon className="w-full h-full" />
        </div>
    </button>
);

const Dock: React.FC<DockProps> = ({ onOpenApp }) => {
    return (
        <div className="bg-white/60 backdrop-blur-xl p-3 rounded-[28px] shadow-2xl shadow-slate-300/20 ring-1 ring-black/5 flex items-center justify-center gap-4">
            {dockNavigationData.map(item => (
                <DockIcon 
                    key={item.page}
                    label={item.label} 
                    icon={item.icon} 
                    onClick={() => onOpenApp(item.page as Page)} 
                />
            ))}
        </div>
    );
};

export default Dock;
