import React from 'react';
import type { Page, DraggableItem } from '../../types';
import AppIcon from './AppIcon';
import Dock from './Dock';
import TopBar from './TopBar';
import TotalRevenueWidget from './widgets/TotalRevenueWidget';
import MessagesWidget from './widgets/MessagesWidget';
import TasksWidget from './widgets/TasksWidget';
import DraggableItemComponent from './DraggableItem';
import NoteItem from './NoteItem';
import { PencilIcon } from '../common/Icons';

interface HomeScreenProps {
    items: DraggableItem[];
    onPositionChange: (id: string, position: { x: number; y: number }) => void;
    onOpenApp: (page: Page) => void;
    onOpenDrawingCanvas: (e: React.MouseEvent) => void;
}

const HomeScreen: React.FC<HomeScreenProps> = ({ items, onPositionChange, onOpenApp, onOpenDrawingCanvas }) => {
    return (
        <div className="w-full h-screen flex flex-col bg-[#F8F9FA] overflow-hidden">
            <TopBar />
            <main className="flex-grow flex p-4 lg:p-6 gap-6">
                {/* Widgets Column */}
                <aside className="hidden md:flex flex-col gap-6 w-full max-w-xs lg:max-w-sm flex-shrink-0">
                    <TotalRevenueWidget />
                    <MessagesWidget />
                    <TasksWidget />
                </aside>

                {/* Main Canvas Area */}
                <div className="flex-grow relative canvas-area">
                    {items.map(item => (
                        <DraggableItemComponent
                            key={item.id}
                            id={item.id}
                            initialPosition={item.position}
                            onPositionChange={onPositionChange}
                        >
                            {item.type === 'app' ? (
                                <AppIcon 
                                    page={item.content as Page}
                                    label={item.label || ''}
                                    onOpen={() => onOpenApp(item.content as Page)} 
                                />
                            ) : (
                                <NoteItem imageData={item.content} />
                            )}
                        </DraggableItemComponent>
                    ))}
                </div>
            </main>
            
            {/* Dock */}
            <footer className="flex-shrink-0 flex justify-center p-4">
                <Dock onOpenApp={onOpenApp} />
            </footer>

            {/* Floating Action Button for Drawing */}
            <button
                onClick={onOpenDrawingCanvas}
                className="absolute bottom-28 right-8 w-16 h-16 bg-white rounded-full shadow-lg flex items-center justify-center text-slate-600 hover:bg-slate-100 transition-all duration-200 active:scale-90"
                title="Yeni Not Ekle"
            >
                <PencilIcon className="w-8 h-8"/>
            </button>
        </div>
    );
};

export default HomeScreen;
