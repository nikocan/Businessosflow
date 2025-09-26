import React from 'react';
import type { Page } from '../../types';
import { navigationData } from '../../data/navigationData';

interface AppIconProps {
    page: Page;
    label: string;
    onOpen: () => void;
}

const AppIcon: React.FC<AppIconProps> = ({ page, label, onOpen }) => {
    const moduleInfo = navigationData.find(m => m.page === page);
    if (!moduleInfo) return null;

    const IconComponent = moduleInfo.icon;

    return (
        <button 
            onClick={onOpen} 
            className="flex flex-col items-center justify-start gap-2 text-center group w-28 h-28"
            style={{ touchAction: 'none' }} // Prevent scrolling on mobile while dragging
        >
            <div className="w-24 h-24 rounded-[28px] shadow-lg flex items-center justify-center transition-transform duration-200 ease-out group-hover:scale-105 group-active:scale-95 overflow-hidden">
                <IconComponent className="w-full h-full" />
            </div>
            <span className="text-xs font-semibold text-slate-700 truncate w-full">{label}</span>
        </button>
    );
};

export default AppIcon;
