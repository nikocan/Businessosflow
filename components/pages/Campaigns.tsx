import React, { useState } from 'react';
import type { MarketingAsset } from '../../types';
import { MarketingAssetStatus } from '../../types';
import { mockMarketingAssets } from '../../data/mockData';
import { VideoCameraIcon, PhotoIcon, DocumentTextIcon, UserCircleIcon, SparklesIcon } from '../common/Icons';
import AddIdeaModal from '../common/AddIdeaModal';
import AIPostGeneratorModal from '../common/AIPostGeneratorModal';

type Tab = 'kanban' | 'library';
type AssetType = 'Video' | 'Görsel' | 'Metin';

const STATUS_COLUMNS: MarketingAssetStatus[] = [
    MarketingAssetStatus.Idea,
    MarketingAssetStatus.InProgress,
    MarketingAssetStatus.AwaitingApproval,
    MarketingAssetStatus.ReadyToUse,
];

const STATUS_COLORS: Record<MarketingAssetStatus, string> = {
    [MarketingAssetStatus.Idea]: 'bg-purple-100 border-purple-300',
    [MarketingAssetStatus.InProgress]: 'bg-amber-100 border-amber-300',
    [MarketingAssetStatus.AwaitingApproval]: 'bg-sky-100 border-sky-300',
    [MarketingAssetStatus.ReadyToUse]: 'bg-emerald-100 border-emerald-300',
};

const PLATFORM_COLORS: Record<MarketingAsset['platform'], string> = {
    'Instagram': 'bg-gradient-to-r from-pink-500 via-red-500 to-yellow-500',
    'Facebook': 'bg-blue-600',
    'TikTok': 'bg-black',
    'Genel': 'bg-slate-500',
};

const ASSET_ICONS: Record<AssetType, React.ReactElement> = {
    'Video': <VideoCameraIcon className="w-4 h-4" />,
    'Görsel': <PhotoIcon className="w-4 h-4" />,
    'Metin': <DocumentTextIcon className="w-4 h-4" />,
};

const AssetCard: React.FC<{ asset: MarketingAsset; onDragStart: (e: React.DragEvent<HTMLDivElement>, asset: MarketingAsset) => void }> = ({ asset, onDragStart }) => (
    <div
        draggable
        onDragStart={(e) => onDragStart(e, asset)}
        className="bg-white p-3 rounded-xl border border-slate-200 shadow-md cursor-grab active:cursor-grabbing space-y-3 transition-shadow hover:shadow-lg data-[dragging=true]:ring-2 data-[dragging=true]:ring-sky-500 data-[dragging=true]:shadow-xl"
        data-asset-id={asset.id}
    >
        {asset.imageUrl && <img src={asset.imageUrl} alt={asset.title} className="w-full h-24 object-cover rounded-lg" />}
        <p className="font-semibold text-slate-800 text-sm leading-snug">{asset.title}</p>
        {asset.content && <p className="text-xs text-slate-500 line-clamp-2">{asset.content}</p>}
        <div className="flex justify-between items-center pt-2 border-t border-slate-100">
            <div className="flex items-center gap-2 text-xs text-slate-600">
                <div className={`w-3 h-3 rounded-full ${PLATFORM_COLORS[asset.platform]}`} title={asset.platform}></div>
                <div className="flex items-center gap-1" title={asset.type}>
                    {ASSET_ICONS[asset.type]}
                </div>
            </div>
            {asset.assigneeAvatar ? (
                 <img src={asset.assigneeAvatar} alt={asset.assignee} title={`Atanan: ${asset.assignee}`} className="w-6 h-6 rounded-full ring-2 ring-white" />
            ) : (
                <div title="Atanmamış">
                    <UserCircleIcon className="w-6 h-6 text-slate-300"/>
                </div>
            )}
        </div>
    </div>
);

const KanbanColumn: React.FC<{
    status: MarketingAssetStatus;
    assets: MarketingAsset[];
    onDragStart: (e: React.DragEvent<HTMLDivElement>, asset: MarketingAsset) => void;
    onDragOver: (e: React.DragEvent<HTMLDivElement>) => void;
    onDrop: (e: React.DragEvent<HTMLDivElement>, status: MarketingAssetStatus) => void;
    isDragOver: boolean;
}> = ({ status, assets, onDragStart, onDragOver, onDrop, isDragOver }) => (
    <div
        onDragOver={onDragOver}
        onDrop={(e) => onDrop(e, status)}
        className={`p-3 bg-slate-100 rounded-2xl min-h-[60vh] transition-all duration-200 ${isDragOver ? 'ring-2 ring-sky-500 ring-offset-2' : ''}`}
    >
        <div className="flex justify-between items-center mb-4 px-1">
            <h3 className="font-bold text-slate-700 text-sm uppercase tracking-wider">{status}</h3>
            <span className="text-sm font-semibold text-slate-500 bg-white/60 px-2 py-0.5 rounded-full">{assets.length}</span>
        </div>
        <div className="space-y-3">
            {assets.map(asset => (
                <AssetCard key={asset.id} asset={asset} onDragStart={onDragStart} />
            ))}
        </div>
    </div>
);

const KanbanBoard: React.FC<{ assets: MarketingAsset[]; setAssets: React.Dispatch<React.SetStateAction<MarketingAsset[]>> }> = ({ assets, setAssets }) => {
    const [draggedAsset, setDraggedAsset] = useState<MarketingAsset | null>(null);
    const [dragOverStatus, setDragOverStatus] = useState<MarketingAssetStatus | null>(null);

    const handleDragStart = (e: React.DragEvent<HTMLDivElement>, asset: MarketingAsset) => {
        const draggedElement = e.currentTarget; // Get a reference before setTimeout
        setDraggedAsset(asset);
        e.dataTransfer.effectAllowed = 'move';
        e.dataTransfer.setData('text/plain', asset.id); // for firefox compatibility
        setTimeout(() => {
            // Use the saved reference, as e.currentTarget might be nullified in async calls
            draggedElement.setAttribute('data-dragging', 'true');
        }, 0);
    };

    const handleDragEnd = () => {
        // When drag ends, we find the element that was being dragged and remove the attribute.
        // We use the `draggedAsset` from state to identify it, as `e.currentTarget` on the container is incorrect.
        if (draggedAsset) {
            const draggedElement = document.querySelector(`[data-asset-id="${draggedAsset.id}"]`);
            if (draggedElement) {
                draggedElement.setAttribute('data-dragging', 'false');
            }
        }
        setDraggedAsset(null);
        setDragOverStatus(null);
    };

    const handleDragOver = (e: React.DragEvent<HTMLDivElement>, status: MarketingAssetStatus) => {
        e.preventDefault();
        if (status !== dragOverStatus) {
            setDragOverStatus(status);
        }
    };

    const handleDrop = (e: React.DragEvent<HTMLDivElement>, newStatus: MarketingAssetStatus) => {
        e.preventDefault();
        if (draggedAsset) {
            setAssets(prevAssets =>
                prevAssets.map(asset =>
                    asset.id === draggedAsset.id ? { ...asset, status: newStatus } : asset
                )
            );
        }
        setDragOverStatus(null);
    };

    return (
        <div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4"
            onDragEnd={handleDragEnd}
            onDragLeave={() => setDragOverStatus(null)}
        >
            {STATUS_COLUMNS.map(status => {
                const columnAssets = assets.filter(asset => asset.status === status);
                return (
                    <KanbanColumn
                        key={status}
                        status={status}
                        assets={columnAssets}
                        onDragStart={handleDragStart}
                        onDragOver={(e) => handleDragOver(e, status)}
                        onDrop={handleDrop}
                        isDragOver={dragOverStatus === status}
                    />
                );
            })}
        </div>
    );
};

const AssetLibrary: React.FC<{ assets: MarketingAsset[] }> = ({ assets }) => (
    <div className="space-y-4">
        <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-lg flex flex-wrap gap-4">
            <input type="text" placeholder="Varlık ara..." className="flex-grow bg-white border-slate-300 rounded-lg py-2 px-3 text-sm" />
            <select className="bg-white border-slate-300 rounded-lg py-2 px-3 text-sm"><option>Tüm Türler</option><option>Video</option><option>Görsel</option><option>Metin</option></select>
            <select className="bg-white border-slate-300 rounded-lg py-2 px-3 text-sm"><option>Tüm Platformlar</option><option>Instagram</option><option>Facebook</option><option>TikTok</option></select>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {assets.map(asset => (
                <div key={asset.id} className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-lg space-y-3">
                    {asset.imageUrl && <img src={asset.imageUrl} alt={asset.title} className="w-full h-32 object-cover rounded-xl" />}
                    <h4 className="font-bold text-slate-800">{asset.title}</h4>
                    <div className="flex items-center gap-2 text-xs text-slate-600">
                        <div className={`w-3 h-3 rounded-full ${PLATFORM_COLORS[asset.platform]}`}></div>
                        <span>{asset.platform}</span>
                        <span className="text-slate-300">|</span>
                        <div className="flex items-center gap-1">
                            {ASSET_ICONS[asset.type]}
                            <span>{asset.type}</span>
                        </div>
                    </div>
                    <p className="text-xs text-slate-500">{asset.content}</p>
                    <div className="pt-3 border-t border-slate-100 flex gap-2">
                        <button className="text-sm font-semibold text-sky-600 bg-sky-100 hover:bg-sky-200 px-3 py-1.5 rounded-lg flex-1 active:scale-95 transition-transform">Planlayıcı'ya Ekle</button>
                    </div>
                </div>
            ))}
        </div>
    </div>
);


const Campaigns: React.FC = () => {
    const [activeTab, setActiveTab] = useState<Tab>('kanban');
    const [assets, setAssets] = useState<MarketingAsset[]>(mockMarketingAssets);
    const [isAddIdeaModalOpen, setIsAddIdeaModalOpen] = useState(false);
    const [isAIPostModalOpen, setIsAIPostModalOpen] = useState(false);

    const handleAddIdea = (newIdea: MarketingAsset) => {
        setAssets(prev => [newIdea, ...prev]);
        setIsAddIdeaModalOpen(false);
    };

    const handleSaveGeneratedPost = (generatedPost: { caption: string; hashtags: string[]; imageBase64: string; imagePrompt: string; }) => {
        const newAsset: MarketingAsset = {
            id: `MA-AI-${Date.now()}`,
            title: generatedPost.caption.substring(0, 50) + (generatedPost.caption.length > 50 ? '...' : ''),
            type: 'Görsel',
            platform: 'Instagram',
            status: MarketingAssetStatus.Idea,
            content: `Hashtags: #${generatedPost.hashtags.join(' #')}\n\nImage Prompt: ${generatedPost.imagePrompt}`,
            imageUrl: `data:image/jpeg;base64,${generatedPost.imageBase64}`,
        };
        setAssets(prev => [newAsset, ...prev]);
    };

    const renderContent = () => {
        switch (activeTab) {
            case 'kanban':
                return <KanbanBoard assets={assets} setAssets={setAssets} />;
            case 'library':
                return <AssetLibrary assets={assets} />;
            default:
                return null;
        }
    };
    
    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                 <div className="flex items-center gap-1 bg-slate-200/80 p-1 rounded-xl">
                    <button onClick={() => setActiveTab('kanban')} className={`px-4 py-2 font-semibold text-sm rounded-lg transition-all ${activeTab === 'kanban' ? 'bg-white text-sky-600 shadow-md' : 'text-slate-600 hover:bg-slate-300/50'}`}>Kanban Panosu</button>
                    <button onClick={() => setActiveTab('library')} className={`px-4 py-2 font-semibold text-sm rounded-lg transition-all ${activeTab === 'library' ? 'bg-white text-sky-600 shadow-md' : 'text-slate-600 hover:bg-slate-300/50'}`}>Varlık Kütüphanesi</button>
                </div>
                 <div className="flex items-center gap-2">
                    <button 
                        onClick={() => setIsAddIdeaModalOpen(true)}
                        className="bg-white border border-slate-300 text-slate-700 font-semibold py-2.5 px-5 rounded-xl hover:bg-slate-50 transition-all duration-200 active:scale-95 flex items-center justify-center gap-2"
                    >
                        Yeni Fikir Ekle
                    </button>
                     <button 
                        onClick={() => setIsAIPostModalOpen(true)}
                        className="bg-sky-600 text-white font-semibold py-2.5 px-5 rounded-xl hover:bg-sky-700 transition-all duration-200 shadow-md hover:shadow-lg active:scale-95 flex items-center justify-center gap-2"
                    >
                        <SparklesIcon className="w-5 h-5"/>
                        AI ile Gönderi Oluştur
                    </button>
                </div>
            </div>
            {renderContent()}
            {isAddIdeaModalOpen && (
                <AddIdeaModal 
                    onClose={() => setIsAddIdeaModalOpen(false)}
                    onAddIdea={handleAddIdea}
                />
            )}
            {isAIPostModalOpen && (
                <AIPostGeneratorModal
                    onClose={() => setIsAIPostModalOpen(false)}
                    onSaveAsset={handleSaveGeneratedPost}
                />
            )}
        </div>
    );
};

export default Campaigns;