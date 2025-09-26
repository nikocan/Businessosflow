import React, { useState } from 'react';
import type { Role, Permission, Warehouse, Product, ApiKey } from '../../types';
import { permissionLabels } from '../../types';
import { mockRoles, mockApiKeys } from '../../data/mockData';
import { EyeIcon, EyeSlashIcon, KeyIcon, ClipboardIcon, TrashIcon } from '../common/Icons';

type Tab = 'roller' | 'entegrasyonlar' | 'bildirimler' | 'depo' | 'api';

interface AyarlarProps {
    warehouses: Warehouse[];
    setWarehouses: React.Dispatch<React.SetStateAction<Warehouse[]>>;
    products: Product[];
    apiKeys: ApiKey[];
    setApiKeys: React.Dispatch<React.SetStateAction<ApiKey[]>>;
}

const Ayarlar: React.FC<AyarlarProps> = ({ warehouses, setWarehouses, products, apiKeys, setApiKeys }) => {
    const [activeTab, setActiveTab] = useState<Tab>('entegrasyonlar');

    const renderContent = () => {
        switch(activeTab) {
            case 'roller':
                return <RollerContent />;
            case 'entegrasyonlar':
                return <EntegrasyonlarContent />;
            case 'api':
                return <ApiAyarlariContent apiKeys={apiKeys} setApiKeys={setApiKeys} />;
            case 'bildirimler':
                return <BildirimlerContent />;
            case 'depo':
                return <DepoYonetimiContent warehouses={warehouses} setWarehouses={setWarehouses} products={products} />;
            default:
                return null;
        }
    };

    return (
        <div className="space-y-8">
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm">
                <div className="border-b border-slate-200">
                    <nav className="flex space-x-2 p-2" aria-label="Tabs">
                        <TabButton name="Roller ve Yetkiler" tab="roller" activeTab={activeTab} setActiveTab={setActiveTab} />
                        <TabButton name="Entegrasyonlar" tab="entegrasyonlar" activeTab={activeTab} setActiveTab={setActiveTab} />
                        <TabButton name="API Ayarları" tab="api" activeTab={activeTab} setActiveTab={setActiveTab} />
                        <TabButton name="Depo Yönetimi" tab="depo" activeTab={activeTab} setActiveTab={setActiveTab} />
                        <TabButton name="Bildirimler" tab="bildirimler" activeTab={activeTab} setActiveTab={setActiveTab} />
                    </nav>
                </div>
                <div className="p-6">
                    {renderContent()}
                </div>
            </div>
        </div>
    );
};

const TabButton: React.FC<{ name: string; tab: Tab; activeTab: Tab; setActiveTab: (tab: Tab) => void; }> = ({ name, tab, activeTab, setActiveTab }) => (
    <button
        onClick={() => setActiveTab(tab)}
        className={`${
            activeTab === tab
                ? 'bg-sky-600 text-white'
                : 'text-slate-500 hover:bg-slate-100 hover:text-slate-800'
        } px-4 py-2 font-medium text-sm rounded-md transition-colors`}
    >
        {name}
    </button>
);

// --- API Ayarları ---

interface ApiAyarlariProps {
    apiKeys: ApiKey[];
    setApiKeys: React.Dispatch<React.SetStateAction<ApiKey[]>>;
}

const ApiAyarlariContent: React.FC<ApiAyarlariProps> = ({ apiKeys, setApiKeys }) => {
    const [isCreateModalOpen, setCreateModalOpen] = useState(false);
    const [newlyCreatedKey, setNewlyCreatedKey] = useState<ApiKey | null>(null);

    const handleCreateKey = (name: string, scopes: Permission[]) => {
        const secret = `sk_live_${crypto.randomUUID().replace(/-/g, '')}`;
        const newKey: ApiKey = {
            id: `apikey_${Date.now()}`,
            name,
            scopes,
            secret,
            maskedKey: `sk_...${secret.slice(-4)}`,
            createdAt: new Date().toISOString().split('T')[0],
            lastUsed: null,
        };
        setApiKeys(prev => [newKey, ...prev]);
        setCreateModalOpen(false);
        setNewlyCreatedKey(newKey);
    };
    
    const handleRevokeKey = (keyId: string) => {
        if (window.confirm("Bu API anahtarını iptal etmek istediğinizden emin misiniz? Bu işlem geri alınamaz.")) {
            setApiKeys(prev => prev.filter(key => key.id !== keyId));
        }
    };

    return (
        <div className="space-y-4">
            <div className="flex justify-between items-start">
                <div>
                    <h2 className="text-xl font-semibold text-slate-800">API Ayarları</h2>
                    <p className="text-slate-500 max-w-2xl">Özel entegrasyonlar ve otomasyonlar oluşturmak için API anahtarları oluşturun ve yönetin.</p>
                </div>
                <button 
                    onClick={() => setCreateModalOpen(true)}
                    className="bg-sky-600 text-white font-semibold py-2 px-4 rounded-md hover:bg-sky-700 shadow-sm flex items-center gap-2"
                >
                    <KeyIcon className="w-5 h-5" /> + Yeni API Anahtarı Oluştur
                </button>
            </div>

            <div className="space-y-3 pt-4">
                {apiKeys.map(key => (
                    <div key={key.id} className="bg-slate-50 border border-slate-200 p-4 rounded-lg flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                        <div className="flex-grow">
                            <p className="font-semibold text-slate-800">{key.name}</p>
                            <div className="flex items-center gap-2 mt-1">
                                <span className="font-mono text-sm bg-slate-200 text-slate-600 px-2 py-0.5 rounded">{key.maskedKey}</span>
                                <p className="text-xs text-slate-500">Oluşturulma: {key.createdAt} | Son Kullanım: {key.lastUsed || 'Hiç'}</p>
                            </div>
                            <div className="flex flex-wrap gap-1.5 mt-2">
                                {key.scopes.map(scope => <span key={scope} className="text-xs bg-sky-100 text-sky-800 px-2 py-0.5 rounded-full">{permissionLabels[scope]}</span>)}
                            </div>
                        </div>
                        <div className="flex-shrink-0">
                            <button onClick={() => handleRevokeKey(key.id)} className="text-sm font-semibold text-red-600 hover:text-red-800 hover:bg-red-50 px-3 py-1.5 rounded-md flex items-center gap-2">
                                <TrashIcon className="w-4 h-4" /> İptal Et
                            </button>
                        </div>
                    </div>
                ))}
            </div>
            
            {isCreateModalOpen && <CreateApiKeyModal onClose={() => setCreateModalOpen(false)} onCreate={handleCreateKey} />}
            {newlyCreatedKey && <ShowApiKeyModal apiKey={newlyCreatedKey} onClose={() => setNewlyCreatedKey(null)} />}
        </div>
    );
};

// --- API MODALS ---
const CreateApiKeyModal: React.FC<{ onClose: () => void, onCreate: (name: string, scopes: Permission[]) => void }> = ({ onClose, onCreate }) => {
    const [name, setName] = useState('');
    const [selectedScopes, setSelectedScopes] = useState<Permission[]>([]);

    const toggleScope = (scope: Permission) => {
        setSelectedScopes(prev => prev.includes(scope) ? prev.filter(s => s !== scope) : [...prev, scope]);
    };
    
    const handleSubmit = () => {
        if (!name || selectedScopes.length === 0) return;
        onCreate(name, selectedScopes);
    };

    return (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4 animate-fade-in">
            <div className="bg-white rounded-xl border border-slate-200 w-full max-w-2xl shadow-2xl flex flex-col max-h-[90vh]">
                <div className="p-4 border-b border-slate-200 flex justify-between items-center">
                    <h2 className="text-xl font-bold">Yeni API Anahtarı Oluştur</h2>
                    <button onClick={onClose} className="text-slate-400 hover:text-slate-800 text-2xl">&times;</button>
                </div>
                <div className="p-6 space-y-4 overflow-y-auto">
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Anahtar Adı</label>
                        <input type="text" value={name} onChange={e => setName(e.target.value)} placeholder="Örn: Raporlama Servisi" className="w-full bg-white border border-slate-300 rounded-md p-2 text-sm focus:ring-sky-500 focus:border-sky-500" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">Yetkiler</label>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            {(Object.keys(permissionLabels) as Permission[]).map(permission => (
                                <label key={permission} className="flex items-center bg-slate-50 p-3 rounded-md border border-slate-200 cursor-pointer hover:bg-slate-100">
                                    <input type="checkbox" checked={selectedScopes.includes(permission)} onChange={() => toggleScope(permission)} className="h-4 w-4 rounded border-slate-300 text-sky-600 focus:ring-sky-500" />
                                    <span className="ml-3 text-sm text-slate-700">{permissionLabels[permission]}</span>
                                </label>
                            ))}
                        </div>
                    </div>
                </div>
                <div className="p-4 bg-slate-50 border-t border-slate-200 flex justify-end space-x-3">
                    <button onClick={onClose} className="bg-white border border-slate-300 text-slate-700 font-semibold py-2 px-4 rounded-md hover:bg-slate-50">İptal</button>
                    <button onClick={handleSubmit} disabled={!name || selectedScopes.length === 0} className="bg-sky-600 text-white font-semibold py-2 px-4 rounded-md hover:bg-sky-700 disabled:bg-sky-400">Oluştur</button>
                </div>
            </div>
        </div>
    );
};

const ShowApiKeyModal: React.FC<{ apiKey: ApiKey, onClose: () => void }> = ({ apiKey, onClose }) => {
    const [copied, setCopied] = useState(false);
    
    const handleCopy = () => {
        if(apiKey.secret) {
            navigator.clipboard.writeText(apiKey.secret);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        }
    };
    
    return (
         <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4 animate-fade-in">
            <div className="bg-white rounded-xl border border-slate-200 w-full max-w-lg shadow-2xl">
                <div className="p-4 border-b border-slate-200">
                    <h2 className="text-xl font-bold">API Anahtarı Oluşturuldu</h2>
                </div>
                 <div className="p-6 space-y-4">
                     <div className="bg-amber-50 border-l-4 border-amber-500 p-3 text-sm text-amber-800 rounded-r-lg">
                         <strong>Önemli:</strong> Bu anahtar yalnızca bir kez gösterilir. Lütfen şimdi kopyalayın ve güvenli bir yere kaydedin.
                    </div>
                    <p className="text-sm font-medium text-slate-700">"{apiKey.name}" için anahtarınız:</p>
                    <div className="relative">
                        <input type="text" value={apiKey.secret} readOnly className="w-full bg-slate-100 border border-slate-300 rounded-md p-3 font-mono text-sm" />
                         <button onClick={handleCopy} className="absolute inset-y-0 right-0 flex items-center px-3 text-slate-500 hover:text-sky-600">
                            {copied ? <span className="text-xs text-emerald-600 font-semibold">Kopyalandı!</span> : <ClipboardIcon className="w-5 h-5" />}
                        </button>
                    </div>
                </div>
                <div className="p-4 bg-slate-50 border-t border-slate-200 flex justify-end">
                    <button onClick={onClose} className="bg-sky-600 text-white font-semibold py-2 px-4 rounded-md hover:bg-sky-700">Anladım, Kapat</button>
                </div>
            </div>
        </div>
    );
};


// --- Depo Yönetimi ---
interface DepoYonetimiProps {
    warehouses: Warehouse[];
    setWarehouses: React.Dispatch<React.SetStateAction<Warehouse[]>>;
    products: Product[];
}

const DepoYonetimiContent: React.FC<DepoYonetimiProps> = ({ warehouses, setWarehouses, products }) => {
    const [newWarehouseName, setNewWarehouseName] = useState('');
    const [newWarehouseLocation, setNewWarehouseLocation] = useState('');
    const [editingWarehouse, setEditingWarehouse] = useState<Warehouse | null>(null);
    const [editedName, setEditedName] = useState('');
    const [editedLocation, setEditedLocation] = useState('');

    const handleAddWarehouse = () => {
        if (newWarehouseName.trim() === '' || newWarehouseLocation.trim() === '') return;
        
        const newWarehouse: Warehouse = {
            id: `W${Date.now()}`,
            name: newWarehouseName.trim(),
            location: newWarehouseLocation.trim(),
        };
        
        setWarehouses(prev => [...prev, newWarehouse]);
        setNewWarehouseName('');
        setNewWarehouseLocation('');
    };

    const handleStartEdit = (warehouse: Warehouse) => {
        setEditingWarehouse(warehouse);
        setEditedName(warehouse.name);
        setEditedLocation(warehouse.location);
    };

    const handleCancelEdit = () => {
        setEditingWarehouse(null);
    };

    const handleSaveEdit = () => {
        if (!editingWarehouse || !editedName.trim() || !editedLocation.trim()) return;
        setWarehouses(prev =>
            prev.map(wh =>
                wh.id === editingWarehouse.id
                    ? { ...wh, name: editedName.trim(), location: editedLocation.trim() }
                    : wh
            )
        );
        setEditingWarehouse(null);
    };

    const handleDeleteWarehouse = (warehouseId: string) => {
        const isWarehouseInUse = products.some(p => p.warehouseId === warehouseId);
        if (isWarehouseInUse) {
            alert("Bu depo ürünlere atandığı için silinemez.");
            return;
        }
        if (window.confirm("Bu depoyu silmek istediğinizden emin misiniz? Bu işlem geri alınamaz.")) {
            setWarehouses(prev => prev.filter(wh => wh.id !== warehouseId));
        }
    };


    return (
         <div className="space-y-4">
            <h2 className="text-xl font-semibold text-slate-800">Depo Yönetimi</h2>
            <p className="text-slate-500">Envanterinizi yöneteceğiniz fiziksel veya sanal depoları oluşturun ve düzenleyin.</p>
            
            <div className="bg-slate-50 p-4 rounded-lg border border-slate-200 flex flex-col sm:flex-row items-end gap-4">
                <div className="flex-grow w-full">
                    <label htmlFor="warehouseName" className="block text-sm font-medium text-slate-700 mb-1">Yeni Depo Adı</label>
                    <input
                        id="warehouseName"
                        type="text"
                        value={newWarehouseName}
                        onChange={(e) => setNewWarehouseName(e.target.value)}
                        placeholder="Örn: Trendyol İade Deposu"
                        className="w-full bg-white border border-slate-300 rounded-md p-2 text-sm text-slate-700 focus:ring-sky-500 focus:border-sky-500"
                    />
                </div>
                 <div className="flex-grow w-full">
                    <label htmlFor="warehouseLocation" className="block text-sm font-medium text-slate-700 mb-1">Konum</label>
                    <input
                        id="warehouseLocation"
                        type="text"
                        value={newWarehouseLocation}
                        onChange={(e) => setNewWarehouseLocation(e.target.value)}
                        placeholder="Örn: Tuzla, İstanbul"
                        className="w-full bg-white border border-slate-300 rounded-md p-2 text-sm text-slate-700 focus:ring-sky-500 focus:border-sky-500"
                    />
                </div>
                <button 
                    onClick={handleAddWarehouse} 
                    className="bg-sky-600 text-white font-semibold py-2 px-4 rounded-md hover:bg-sky-700 disabled:opacity-50 w-full sm:w-auto"
                    disabled={!newWarehouseName || !newWarehouseLocation}
                >
                    + Depo Ekle
                </button>
            </div>

            <div className="space-y-3">
                <h3 className="text-lg font-semibold text-slate-700 mt-4">Mevcut Depolar</h3>
                {warehouses.map(wh => (
                    <div key={wh.id} className="bg-white border border-slate-200 p-4 rounded-lg">
                        {editingWarehouse?.id === wh.id ? (
                            <div className="space-y-3 animate-fade-in">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                     <input
                                        type="text"
                                        value={editedName}
                                        onChange={(e) => setEditedName(e.target.value)}
                                        className="w-full bg-white border border-slate-300 rounded-md p-2 text-sm font-semibold"
                                    />
                                     <input
                                        type="text"
                                        value={editedLocation}
                                        onChange={(e) => setEditedLocation(e.target.value)}
                                        className="w-full bg-white border border-slate-300 rounded-md p-2 text-sm"
                                    />
                                </div>
                                <div className="flex justify-end gap-2">
                                    <button onClick={handleCancelEdit} className="text-sm text-slate-600 hover:underline px-3 py-1">İptal</button>
                                    <button onClick={handleSaveEdit} className="text-sm text-white bg-emerald-600 hover:bg-emerald-700 font-semibold px-4 py-1.5 rounded-md">Kaydet</button>
                                </div>
                            </div>
                        ) : (
                            <div className="flex justify-between items-center">
                                <div>
                                    <p className="font-semibold text-slate-800">{wh.name}</p>
                                    <p className="text-xs text-slate-500">{wh.location}</p>
                                </div>
                                <div className="flex items-center gap-4">
                                    <button onClick={() => handleStartEdit(wh)} className="text-sm text-sky-600 hover:underline font-semibold">
                                        Düzenle
                                    </button>
                                    <button onClick={() => handleDeleteWarehouse(wh.id)} className="text-sm text-red-600 hover:underline font-semibold">
                                        Sil
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
};

const RollerContent: React.FC = () => {
    const [selectedRole, setSelectedRole] = useState<Role>(mockRoles[0]);

    return (
        <div className="space-y-4">
            <div className="flex justify-between items-center">
                <div>
                    <h2 className="text-xl font-semibold text-slate-800">Roller ve Yetkiler Yönetimi (RBAC)</h2>
                    <p className="text-slate-500">Farklı kullanıcı rolleri oluşturun ve her rolün yetkilerini belirleyin.</p>
                </div>
                <button className="bg-sky-600 text-white font-semibold py-2 px-4 rounded-md hover:bg-sky-700 shadow-sm">
                    + Yeni Rol Ekle
                </button>
            </div>
            <div className="flex flex-col md:flex-row gap-6 pt-4">
                <div className="w-full md:w-1/3 border border-slate-200 rounded-lg">
                    <ul className="divide-y divide-slate-200">
                        {mockRoles.map(role => (
                            <li key={role.id}>
                                <button
                                    onClick={() => setSelectedRole(role)}
                                    className={`w-full text-left p-4 ${selectedRole.id === role.id ? 'bg-sky-50' : 'hover:bg-slate-50'}`}
                                >
                                    <p className={`font-semibold ${selectedRole.id === role.id ? 'text-sky-600' : 'text-slate-800'}`}>{role.name}</p>
                                    <p className="text-xs text-slate-500">{role.description}</p>
                                </button>
                            </li>
                        ))}
                    </ul>
                </div>
                <div className="w-full md:w-2/3">
                    <h3 className="text-lg font-semibold text-slate-800 mb-3">{selectedRole.name} Rolünün Yetkileri</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {(Object.keys(permissionLabels) as Permission[]).map(permissionKey => (
                            <div key={permissionKey} className="flex items-center bg-slate-50 p-3 rounded-md border border-slate-200">
                                <input
                                    id={permissionKey}
                                    type="checkbox"
                                    checked={selectedRole.permissions.includes(permissionKey)}
                                    readOnly
                                    className="h-4 w-4 rounded border-slate-300 bg-white text-sky-600 focus:ring-sky-500 cursor-not-allowed"
                                />
                                <label htmlFor={permissionKey} className="ml-3 text-sm text-slate-700">
                                    {permissionLabels[permissionKey]}
                                </label>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

const integrations = [
    { id: 'trendyol', name: 'Trendyol', type: 'Pazaryeri', logo: 'https://img.icons8.com/color/48/trendyol.png' },
    { id: 'yurtici', name: 'Yurtiçi Kargo', type: 'Kargo', logo: 'https://img.icons8.com/fluency/48/delivery-truck.png' },
    { id: 'facebook', name: 'Facebook/Instagram', type: 'Sosyal Medya', logo: 'https://img.icons8.com/fluency/48/instagram-new.png' },
    { id: 'amazon', name: 'Amazon SP-API', type: 'Pazaryeri', logo: 'https://img.icons8.com/color/48/amazon.png' },
    { id: 'shopify', name: 'Shopify', type: 'E-ticaret', logo: 'https://img.icons8.com/color/48/shopify.png' },
];

const EntegrasyonlarContent: React.FC = () => {
    const [connected, setConnected] = useState({
        trendyol: false,
        yurtici: true,
        facebook: true,
        amazon: false,
        shopify: false,
    });
    const [modalPlatform, setModalPlatform] = useState<string | null>(null);

    const handleConnect = (platformId: string) => {
        setConnected(prev => ({ ...prev, [platformId]: true }));
        setModalPlatform(null);
    };

    const handleDisconnect = (platformId: string) => {
        if(window.confirm(`${integrations.find(p=>p.id === platformId)?.name} entegrasyonunun bağlantısını kesmek istediğinizden emin misiniz?`)) {
            setConnected(prev => ({ ...prev, [platformId]: false }));
        }
    };

    return (
     <div className="space-y-4">
        <h2 className="text-xl font-semibold text-slate-800">Uygulama Entegrasyonları</h2>
        <p className="text-slate-500">Pazaryerleri, kargo firmaları, ödeme sistemleri ve sosyal medya hesaplarınızı yönetin.</p>
        <div className="space-y-3">
            {integrations.map(int => (
                 <IntegrationItem 
                    key={int.id}
                    id={int.id}
                    name={int.name} 
                    type={int.type}
                    logo={int.logo} 
                    connected={connected[int.id as keyof typeof connected]}
                    onConnectClick={() => setModalPlatform(int.id)}
                    onDisconnectClick={() => handleDisconnect(int.id)}
                />
            ))}
        </div>
        {modalPlatform && (
            <IntegrationModal 
                platform={integrations.find(p => p.id === modalPlatform)!}
                onClose={() => setModalPlatform(null)}
                onSave={() => handleConnect(modalPlatform)}
            />
        )}
    </div>
    );
};

const IntegrationItem: React.FC<{id: string, name: string, type: string, logo: string, connected: boolean, onConnectClick: () => void, onDisconnectClick: () => void}> = ({id, name, type, logo, connected, onConnectClick, onDisconnectClick}) => (
    <div className="bg-slate-50 border border-slate-200 p-4 rounded-lg flex justify-between items-center transition-colors hover:border-slate-300">
        <div className="flex items-center gap-4">
            <img src={logo} alt={name} className="h-10 w-10" />
            <div>
                <p className="font-semibold text-slate-800">{name}</p>
                <p className="text-xs text-slate-500">{type}</p>
            </div>
        </div>
        {connected ? (
            <div className="relative inline-block text-left group">
                <button className="flex items-center gap-2 px-3 py-2 text-xs font-semibold text-emerald-700 bg-emerald-100 rounded-md">
                    <svg className="w-3.5 h-3.5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                    Bağlı
                    <svg className="w-4 h-4 -mr-1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clipRule="evenodd" /></svg>
                </button>
                 <div className="absolute right-0 mt-2 w-48 origin-top-right bg-white border border-slate-200 rounded-md shadow-lg z-10 hidden group-hover:block">
                    <div className="py-1">
                        <button onClick={onDisconnectClick} className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 hover:text-red-700">Bağlantıyı Kes</button>
                    </div>
                </div>
            </div>
        ) : (
             <button 
                onClick={onConnectClick}
                className="bg-slate-200 text-slate-700 font-semibold py-2 px-4 rounded-md hover:bg-slate-300 transition-colors"
            >
                Bağla
            </button>
        )}
    </div>
);


const IntegrationModal: React.FC<{platform: {id: string, name: string}, onClose: () => void, onSave: () => void}> = ({ platform, onClose, onSave }) => {
    const [apiKey, setApiKey] = useState('');
    const [apiSecret, setApiSecret] = useState('');
    const [sellerId, setSellerId] = useState('');
    const [showSecret, setShowSecret] = useState(false);

    const canSave = apiKey && apiSecret && sellerId;

    return (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4 animate-fade-in">
            <div className="bg-white rounded-xl border border-slate-200 w-full max-w-lg shadow-2xl">
                <div className="p-4 border-b border-slate-200 flex justify-between items-center">
                    <h2 className="text-xl font-bold">{platform.name} Entegrasyonu</h2>
                    <button onClick={onClose} className="text-slate-400 hover:text-slate-800 text-2xl">&times;</button>
                </div>
                <div className="p-6 space-y-4">
                    <div className="bg-sky-50 border-l-4 border-sky-500 p-3 text-sm text-sky-800 rounded-r-lg">
                        Bu bilgilere {platform.name} satıcı panelinizdeki <strong>Hesap Bilgileri &gt; Entegrasyon Bilgileri</strong> sayfasından ulaşabilirsiniz.
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Satıcı ID (Cari ID)</label>
                        <input
                            type="text"
                            value={sellerId}
                            onChange={(e) => setSellerId(e.target.value)}
                            className="w-full bg-white border border-slate-300 rounded-md p-2 text-sm text-slate-700 focus:ring-sky-500 focus:border-sky-500"
                        />
                    </div>
                     <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">API Key</label>
                        <input
                            type="text"
                            value={apiKey}
                            onChange={(e) => setApiKey(e.target.value)}
                            className="w-full bg-white border border-slate-300 rounded-md p-2 text-sm text-slate-700 focus:ring-sky-500 focus:border-sky-500"
                        />
                    </div>
                     <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">API Secret</label>
                        <div className="relative">
                            <input
                                type={showSecret ? 'text' : 'password'}
                                value={apiSecret}
                                onChange={(e) => setApiSecret(e.target.value)}
                                className="w-full bg-white border border-slate-300 rounded-md p-2 pr-10 text-sm text-slate-700 focus:ring-sky-500 focus:border-sky-500"
                            />
                            <button
                                type="button"
                                onClick={() => setShowSecret(!showSecret)}
                                className="absolute inset-y-0 right-0 flex items-center px-3 text-slate-500 hover:text-sky-600"
                            >
                                {showSecret ? (
                                    <EyeSlashIcon className="h-5 w-5" />
                                ) : (
                                    <EyeIcon className="h-5 w-5" />
                                )}
                            </button>
                        </div>
                    </div>
                </div>
                <div className="p-4 bg-slate-50 border-t border-slate-200 flex justify-end space-x-3">
                    <button type="button" onClick={onClose} className="bg-white border border-slate-300 text-slate-700 font-semibold py-2 px-4 rounded-md hover:bg-slate-50">İptal</button>
                    <button onClick={onSave} disabled={!canSave} className="bg-sky-600 text-white font-semibold py-2 px-4 rounded-md hover:bg-sky-700 disabled:bg-sky-400 disabled:cursor-not-allowed transition-colors duration-150">
                        Kaydet ve Bağlan
                    </button>
                </div>
            </div>
        </div>
    );
}

const BildirimlerContent: React.FC = () => (
    <div className="space-y-4">
        <h2 className="text-xl font-semibold text-slate-800">Bildirim Ayarları</h2>
        <p className="text-slate-500">Sistem uyarıları ve bildirimler için kurallar belirleyin.</p>
        <div className="space-y-3">
            <NotificationToggle label="Stok alt limite düştüğünde uyar" description="Bir ürünün stoğu belirlediğiniz limitin altına düştüğünde e-posta gönderir." enabled={true} />
            <NotificationToggle label="Yeni sipariş geldiğinde uyar" description="Her yeni sipariş için Slack kanalına bildirim gönderir." enabled={true} />
            <NotificationToggle label="Fatura vadesi geçtiğinde uyar" description="Ödeme vadesi geçen faturalar için günlük özet raporu gönderir." enabled={false} />
        </div>
    </div>
);

const NotificationToggle: React.FC<{label: string, description: string, enabled: boolean}> = ({label, description, enabled}) => (
    <div className="bg-slate-50 border border-slate-200 p-4 rounded-lg flex justify-between items-center">
        <div>
            <p className="font-semibold text-slate-800">{label}</p>
            <p className="text-xs text-slate-500 max-w-md">{description}</p>
        </div>
        <div className={`relative inline-block w-12 h-6 rounded-full transition-colors cursor-pointer ${enabled ? 'bg-sky-600' : 'bg-slate-200'}`}>
            <span className={`absolute top-1 left-1 inline-block w-4 h-4 bg-white rounded-full transform transition-transform ${enabled ? 'translate-x-6' : 'translate-x-0'}`}></span>
        </div>
    </div>
);

export default Ayarlar;