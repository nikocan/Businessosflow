import React, { useState, useMemo, useEffect, Fragment } from 'react';
import type { Invoice, Bayi, Supplier } from '../../../types';

// --- Helper Functions ---
const getMonthStart = (date: Date) => new Date(date.getFullYear(), date.getMonth(), 1);
const getMonthEnd = (date: Date) => new Date(date.getFullYear(), date.getMonth() + 1, 0);
const getYearStart = (date: Date) => new Date(date.getFullYear(), 0, 1);
const getYearEnd = (date: Date) => new Date(date.getFullYear(), 11, 31);
const formatDate = (date: Date) => date.toISOString().split('T')[0];

const ArrowUturnLeftIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 15L3 9m0 0l6-6M3 9h12a6 6 0 010 12h-3" />
    </svg>
);
const ArrowDownTrayIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" />
    </svg>
);


// --- Props Interface ---
interface MuhasebeRaporlarProps {
    invoices: Invoice[];
    bayiler: Bayi[];
    suppliers: Supplier[];
    onBack: () => void;
}

// --- Sub-components ---
const StatCard: React.FC<{ title: string; value: string; colorClass?: string }> = ({ title, value, colorClass = 'text-slate-800' }) => (
    <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
        <p className="text-sm text-slate-500">{title}</p>
        <p className={`text-2xl font-bold ${colorClass}`}>{value}</p>
    </div>
);

const FilterButton: React.FC<{ label: string; isActive: boolean; onClick: () => void }> = ({ label, isActive, onClick }) => (
    <button
        onClick={onClick}
        className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors ${isActive ? 'bg-sky-600 text-white shadow' : 'bg-white hover:bg-slate-100 text-slate-600 border border-slate-300'}`}
    >
        {label}
    </button>
);

const LOCAL_STORAGE_KEY = 'muhasebeRaporAyarlari';

const ReportInvoiceRow: React.FC<{ invoice: Invoice; isExpanded: boolean; onToggleExpand: (id: string) => void; }> = ({ invoice, isExpanded, onToggleExpand }) => (
    <Fragment>
        <tr className="border-b border-slate-200 hover:bg-slate-50 cursor-pointer" onClick={() => onToggleExpand(invoice.id)}>
            <td className="px-4 py-3 text-center">
                <span className="text-sky-600 transition-transform duration-200 inline-block" style={{ transform: isExpanded ? 'rotate(90deg)' : 'rotate(0deg)' }}>►</span>
            </td>
            <td className="px-4 py-3 font-medium text-slate-900">{invoice.id}</td>
            <td className="px-4 py-3">
                <span className={`font-semibold ${invoice.invoiceType === 'Giden' ? 'text-sky-700' : 'text-indigo-700'}`}>{invoice.invoiceType}</span>
            </td>
            <td className="px-4 py-3">{invoice.customerName}</td>
            <td className="px-4 py-3">{invoice.issueDate}</td>
            <td className="px-4 py-3 font-semibold text-right">₺{invoice.total.toFixed(2)}</td>
            <td className="px-4 py-3">{invoice.status}</td>
        </tr>
        {isExpanded && (
            <tr className="bg-slate-50/50">
                <td colSpan={7} className="p-3">
                    <div className="bg-white p-3 rounded-md border border-slate-200 animate-fade-in">
                        <h4 className="font-bold text-sky-600 mb-2 text-xs">Fatura İçeriği</h4>
                        <table className="min-w-full text-xs">
                            <thead className="bg-slate-100 text-slate-600">
                                <tr>
                                    <th className="p-2 text-left font-medium">Ürün/Hizmet</th>
                                    <th className="p-2 text-center font-medium">Adet</th>
                                    <th className="p-2 text-right font-medium">Birim Fiyat</th>
                                    <th className="p-2 text-right font-medium">Toplam</th>
                                </tr>
                            </thead>
                            <tbody>
                            {invoice.items.map((item, index) => (
                                <tr key={index} className="border-b border-slate-100 last:border-none">
                                    <td className="p-2">{item.productName}</td>
                                    <td className="p-2 text-center">{item.quantity}</td>
                                    <td className="p-2 text-right">₺{item.unitPrice.toFixed(2)}</td>
                                    <td className="p-2 text-right font-semibold">₺{item.total.toFixed(2)}</td>
                                </tr>
                            ))}
                            </tbody>
                        </table>
                    </div>
                </td>
            </tr>
        )}
    </Fragment>
);


// --- Main Component ---
const MuhasebeRaporlar: React.FC<MuhasebeRaporlarProps> = ({ invoices, bayiler, suppliers, onBack }) => {
    const [dateFilter, setDateFilter] = useState('thisMonth');
    const [customStartDate, setCustomStartDate] = useState('');
    const [customEndDate, setCustomEndDate] = useState('');
    const [typeFilter, setTypeFilter] = useState<'Tümü' | 'Giden' | 'Gelen'>('Giden');
    const [partyFilter, setPartyFilter] = useState<string>('Tümü');
    const [notification, setNotification] = useState<string | null>(null);
    const [expandedInvoiceIds, setExpandedInvoiceIds] = useState<Record<string, boolean>>({});

    const handleToggleExpand = (invoiceId: string) => {
        setExpandedInvoiceIds(prev => ({
            ...prev,
            [invoiceId]: !prev[invoiceId],
        }));
    };

    // Load settings from localStorage on component mount
    useEffect(() => {
        const savedSettingsJSON = localStorage.getItem(LOCAL_STORAGE_KEY);
        if (savedSettingsJSON) {
            try {
                const savedSettings = JSON.parse(savedSettingsJSON);
                setDateFilter(savedSettings.dateFilter || 'thisMonth');
                setCustomStartDate(savedSettings.customStartDate || '');
                setCustomEndDate(savedSettings.customEndDate || '');
                setTypeFilter(savedSettings.typeFilter || 'Giden');
                setPartyFilter(savedSettings.partyFilter || 'Tümü');
            } catch (error) {
                console.error("Rapor ayarları okunurken hata oluştu:", error);
                localStorage.removeItem(LOCAL_STORAGE_KEY);
            }
        }
    }, []); // Empty array ensures this runs only once on mount

    // Show temporary notification
    const showNotification = (message: string) => {
        setNotification(message);
        setTimeout(() => setNotification(null), 3000);
    };

    const handleSaveSettings = () => {
        const settings = {
            dateFilter,
            customStartDate,
            customEndDate,
            typeFilter,
            partyFilter,
        };
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(settings));
        showNotification('Filtre ayarları başarıyla kaydedildi.');
    };

    const filteredInvoices = useMemo(() => {
        let dateRange = { start: new Date(), end: new Date() };
        const today = new Date();
        
        switch(dateFilter) {
            case 'thisMonth':
                dateRange = { start: getMonthStart(today), end: getMonthEnd(today) };
                break;
            case 'lastMonth':
                const lastMonth = new Date(today.getFullYear(), today.getMonth() - 1, 1);
                dateRange = { start: getMonthStart(lastMonth), end: getMonthEnd(lastMonth) };
                break;
            case 'thisYear':
                 dateRange = { start: getYearStart(today), end: getYearEnd(today) };
                break;
            case 'custom':
                dateRange = { 
                    start: customStartDate ? new Date(customStartDate) : new Date('1970-01-01'),
                    end: customEndDate ? new Date(customEndDate) : new Date('2999-12-31')
                };
                break;
        }

        return invoices.filter(inv => {
            const issueDate = new Date(inv.issueDate);
            if (issueDate < dateRange.start || issueDate > dateRange.end) return false;

            if (typeFilter !== 'Tümü' && inv.invoiceType !== typeFilter) return false;
            
            if (partyFilter !== 'Tümü') {
                if (inv.invoiceType === 'Giden' && inv.bayiId !== partyFilter) return false;
                if (inv.invoiceType === 'Gelen') {
                    const supplier = suppliers.find(s => s.id === partyFilter);
                    if (supplier?.name !== inv.customerName) return false;
                }
            }
            return true;
        });

    }, [invoices, dateFilter, customStartDate, customEndDate, typeFilter, partyFilter, suppliers]);
    
    const summaryData = useMemo(() => {
        const totalCiro = filteredInvoices.filter(i => i.invoiceType === 'Giden').reduce((sum, i) => sum + i.total, 0);
        const totalGider = filteredInvoices.filter(i => i.invoiceType === 'Gelen').reduce((sum, i) => sum + i.total, 0);
        const netKarZarar = totalCiro - totalGider;
        const totalFatura = filteredInvoices.length;
        return { totalCiro, totalGider, netKarZarar, totalFatura };
    }, [filteredInvoices]);

    const handleDateFilterChange = (filter: string) => {
        setDateFilter(filter);
        if (filter !== 'custom') {
            setCustomStartDate('');
            setCustomEndDate('');
        }
    };

    const handleExportCSV = () => {
        const headers = ["Fatura No", "Tür", "Karşı Taraf", "Tarih", "Vade Tarihi", "Durum", "Tutar"];
        const rows = filteredInvoices.map(inv => 
            [
                `"${inv.id}"`,
                `"${inv.invoiceType}"`,
                `"${inv.customerName}"`,
                `"${inv.issueDate}"`,
                `"${inv.dueDate}"`,
                `"${inv.status}"`,
                inv.total.toFixed(2)
            ].join(',')
        );

        const csvContent = "data:text/csv;charset=utf-8," + [headers.join(','), ...rows].join('\n');
        const encodedUri = encodeURI(csvContent);
        const link = document.createElement("a");
        link.setAttribute("href", encodedUri);
        link.setAttribute("download", "muhasebe_raporu.csv");
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    const counterpartyOptions = useMemo(() => {
        if (typeFilter === 'Giden') return bayiler;
        if (typeFilter === 'Gelen') return suppliers;
        return [];
    }, [typeFilter, bayiler, suppliers]);


    return (
        <div className="space-y-6 animate-fade-in">
            <div className="flex justify-between items-center">
                <button onClick={onBack} className="flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-slate-900">
                    <ArrowUturnLeftIcon className="w-5 h-5" />
                    Geri
                </button>
                <h1 className="text-2xl font-bold text-slate-800">Muhasebe Raporları</h1>
                 <button 
                    onClick={handleExportCSV}
                    disabled={filteredInvoices.length === 0}
                    className="flex items-center gap-2 bg-emerald-600 text-white font-semibold py-2 px-4 rounded-md hover:bg-emerald-700 shadow-sm transition-all duration-150 disabled:bg-emerald-300 disabled:cursor-not-allowed"
                >
                    <ArrowDownTrayIcon className="w-5 h-5"/>
                    CSV Olarak İndir
                </button>
            </div>

            {notification && (
                <div className="bg-emerald-100 text-emerald-700 text-center py-2 text-sm rounded-lg animate-fade-in">
                   {notification}
                </div>
             )}
            
            {/* Filters */}
            <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {/* Date Filter */}
                    <div className="space-y-2">
                        <label className="text-sm font-semibold text-slate-700">Tarih Aralığı</label>
                        <div className="flex flex-wrap gap-2">
                            <FilterButton label="Bu Ay" isActive={dateFilter === 'thisMonth'} onClick={() => handleDateFilterChange('thisMonth')} />
                            <FilterButton label="Geçen Ay" isActive={dateFilter === 'lastMonth'} onClick={() => handleDateFilterChange('lastMonth')} />
                            <FilterButton label="Bu Yıl" isActive={dateFilter === 'thisYear'} onClick={() => handleDateFilterChange('thisYear')} />
                        </div>
                         {dateFilter === 'custom' && (
                            <div className="flex gap-2 items-center animate-fade-in">
                                <input type="date" value={customStartDate} onChange={e => setCustomStartDate(e.target.value)} className="w-full border-slate-300 rounded-md p-1.5 text-xs"/>
                                <span className="text-slate-500">-</span>
                                <input type="date" value={customEndDate} onChange={e => setCustomEndDate(e.target.value)} className="w-full border-slate-300 rounded-md p-1.5 text-xs"/>
                            </div>
                         )}
                         <button onClick={() => handleDateFilterChange('custom')} className="text-xs text-sky-600 hover:underline mt-1">Özel Aralık Seç</button>
                    </div>
                     {/* Type Filter */}
                    <div className="space-y-2">
                        <label htmlFor="typeFilter" className="text-sm font-semibold text-slate-700">Fatura Türü</label>
                        <select id="typeFilter" value={typeFilter} onChange={e => { setTypeFilter(e.target.value as any); setPartyFilter('Tümü'); }} className="w-full border-slate-300 rounded-md p-2 text-sm">
                            <option value="Tümü">Tümü</option>
                            <option value="Giden">Satış Faturası (Giden)</option>
                            <option value="Gelen">Alış Faturası (Gelen)</option>
                        </select>
                    </div>
                     {/* Counterparty Filter */}
                    <div className="space-y-2">
                        <label htmlFor="partyFilter" className="text-sm font-semibold text-slate-700">Karşı Taraf</label>
                        <select id="partyFilter" value={partyFilter} onChange={e => setPartyFilter(e.target.value)} disabled={typeFilter === 'Tümü'} className="w-full border-slate-300 rounded-md p-2 text-sm disabled:bg-slate-100 disabled:cursor-not-allowed">
                            <option value="Tümü">Tümü</option>
                            {counterpartyOptions.map(party => (
                                <option key={party.id} value={party.id}>{party.name}</option>
                            ))}
                        </select>
                    </div>
                </div>
                 <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row justify-end gap-2">
                    <button 
                        onClick={handleSaveSettings}
                        className="text-sm font-semibold text-white bg-sky-600 hover:bg-sky-700 px-4 py-2 rounded-md transition-colors"
                    >
                        Ayarları Kaydet
                    </button>
                </div>
            </div>

            {/* Summary */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <StatCard title="Toplam Ciro (Satış)" value={`₺${summaryData.totalCiro.toLocaleString('tr-TR', {minimumFractionDigits: 2})}`} colorClass="text-emerald-600"/>
                <StatCard title="Toplam Gider (Alış)" value={`₺${summaryData.totalGider.toLocaleString('tr-TR', {minimumFractionDigits: 2})}`} colorClass="text-red-600"/>
                <StatCard title="Net Kar/Zarar" value={`₺${summaryData.netKarZarar.toLocaleString('tr-TR', {minimumFractionDigits: 2})}`} colorClass={summaryData.netKarZarar >= 0 ? 'text-emerald-600' : 'text-red-600'}/>
                <StatCard title="Toplam Fatura" value={summaryData.totalFatura.toLocaleString('tr-TR')} />
            </div>

            {/* Table */}
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                 <div className="overflow-x-auto max-h-[60vh]">
                     <table className="min-w-full text-sm text-left text-slate-600">
                        <thead className="bg-slate-50 text-xs uppercase text-slate-400 sticky top-0">
                            <tr>
                                <th className="px-4 py-3 font-medium w-12"></th>
                                <th className="px-4 py-3 font-medium">Fatura No</th>
                                <th className="px-4 py-3 font-medium">Tür</th>
                                <th className="px-4 py-3 font-medium">Karşı Taraf</th>
                                <th className="px-4 py-3 font-medium">Tarih</th>
                                <th className="px-4 py-3 font-medium">Tutar</th>
                                <th className="px-4 py-3 font-medium">Durum</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredInvoices.length > 0 ? filteredInvoices.map((invoice) => (
                                 <ReportInvoiceRow
                                    key={invoice.id}
                                    invoice={invoice}
                                    isExpanded={!!expandedInvoiceIds[invoice.id]}
                                    onToggleExpand={handleToggleExpand}
                                />
                            )) : (
                                <tr>
                                    <td colSpan={7} className="text-center py-10 text-slate-500">Seçili filtrelere uygun fatura bulunamadı.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default MuhasebeRaporlar;