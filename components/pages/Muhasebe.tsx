import React, { useState, Fragment, useMemo } from 'react';
import type { Invoice, Bayi, Product, Supplier, CariHareket } from '../../types';
import AddInvoiceModal from '../common/AddInvoiceModal';
import AddPurchaseInvoiceModal from '../common/AddPurchaseInvoiceModal';
import MuhasebeRaporlar from './muhasebe/MuhasebeRaporlar';

const getStatusColor = (status: Invoice['status']) => {
    switch (status) {
        case 'Ödendi': return 'bg-emerald-100 text-emerald-700';
        case 'Bekliyor': return 'bg-amber-100 text-amber-700';
        case 'Gecikti': return 'bg-red-100 text-red-700';
        default: return 'bg-slate-100 text-slate-600';
    }
};

const StatCard: React.FC<{ title: string; value: string; }> = ({ title, value }) => (
    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
        <p className="text-sm text-slate-500">{title}</p>
        <p className="text-2xl font-bold text-slate-800">{value}</p>
    </div>
);

interface InvoiceRowProps {
    invoice: Invoice;
    onMarkAsPaid: (invoice: Invoice) => void;
    isExpanded: boolean;
    onToggleExpand: (invoiceId: string) => void;
}


const InvoiceRow: React.FC<InvoiceRowProps> = ({ invoice, onMarkAsPaid, isExpanded, onToggleExpand }) => {
    return (
        <Fragment>
            <tr 
                className="border-b border-slate-200 hover:bg-slate-50 cursor-pointer transition-colors duration-150"
                onClick={() => onToggleExpand(invoice.id)}
            >
                <td className="px-6 py-4">
                    <span className="text-sky-600 transition-transform duration-200" style={{ transform: isExpanded ? 'rotate(90deg)' : 'rotate(0deg)', display: 'inline-block' }}>
                        ►
                    </span>
                </td>
                <td className="px-6 py-4 font-medium text-slate-900">{invoice.id}</td>
                <td className="px-6 py-4">{invoice.customerName}</td>
                <td className="px-6 py-4">{invoice.issueDate}</td>
                <td className="px-6 py-4">{invoice.dueDate}</td>
                <td className="px-6 py-4 font-semibold">₺{invoice.total.toFixed(2)}</td>
                <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(invoice.status)}`}>
                        {invoice.status}
                    </span>
                </td>
            </tr>
            {isExpanded && (
                <tr className="bg-slate-50">
                    <td colSpan={7} className="p-0">
                        <div className="p-4 animate-fade-in">
                            <div className="flex justify-between items-start">
                                <h4 className="font-bold text-sky-600 mb-2 text-sm">Fatura İçeriği</h4>
                                { (invoice.status === 'Bekliyor' || invoice.status === 'Gecikti') && (
                                    <button
                                        onClick={() => onMarkAsPaid(invoice)}
                                        className="bg-emerald-100 text-emerald-700 text-xs font-semibold py-1.5 px-3 rounded-md hover:bg-emerald-200 transition-colors"
                                    >
                                        Ödendi Olarak İşaretle
                                    </button>
                                )}
                            </div>
                            <table className="min-w-full text-xs bg-white rounded-md shadow-inner mt-2">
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
};

interface MuhasebeProps {
    invoices: Invoice[];
    setInvoices: React.Dispatch<React.SetStateAction<Invoice[]>>;
    bayiler: Bayi[];
    setBayiler: React.Dispatch<React.SetStateAction<Bayi[]>>;
    cariHareketler: CariHareket[];
    setCariHareketler: React.Dispatch<React.SetStateAction<CariHareket[]>>;
    products: Product[];
    suppliers: Supplier[];
}

const Muhasebe: React.FC<MuhasebeProps> = ({ invoices, setInvoices, bayiler, setBayiler, cariHareketler, setCariHareketler, products, suppliers }) => {
    const [isSalesModalOpen, setIsSalesModalOpen] = useState(false);
    const [isPurchaseModalOpen, setIsPurchaseModalOpen] = useState(false);
    const [view, setView] = useState<'list' | 'reports'>('list');
    const [activeTab, setActiveTab] = useState<'Giden' | 'Gelen'>('Giden');
    const [expandedInvoiceIds, setExpandedInvoiceIds] = useState<Record<string, boolean>>({});

    const handleToggleExpand = (invoiceId: string) => {
        setExpandedInvoiceIds(prev => ({
            ...prev,
            [invoiceId]: !prev[invoiceId],
        }));
    };

    const handleAddSalesInvoice = (newInvoiceData: Omit<Invoice, 'invoiceType'>) => {
        const newInvoice: Invoice = { ...newInvoiceData, invoiceType: 'Giden' };
        setInvoices(prevInvoices => [newInvoice, ...prevInvoices]);
        setIsSalesModalOpen(false);
    };
    
    const handleAddPurchaseInvoice = (newInvoiceData: Omit<Invoice, 'invoiceType'>) => {
        const newInvoice: Invoice = { ...newInvoiceData, invoiceType: 'Gelen' };
        setInvoices(prevInvoices => [newInvoice, ...prevInvoices]);
        setIsPurchaseModalOpen(false);
    };

    const handleMarkAsPaid = (invoiceToPay: Invoice) => {
        const updatedInvoices = invoices.map(inv => 
            inv.id === invoiceToPay.id ? { ...inv, status: 'Ödendi' as const } : inv
        );
        setInvoices(updatedInvoices);

        if (invoiceToPay.invoiceType === 'Giden' && invoiceToPay.bayiId) {
            const newHareket: CariHareket = {
                id: `CH-PAY-${invoiceToPay.id}`,
                bayiId: invoiceToPay.bayiId,
                date: new Date().toISOString().split('T')[0],
                description: `${invoiceToPay.id} Nolu Fatura Tahsilatı`,
                type: 'Tahsilat',
                amount: invoiceToPay.total,
            };
            setCariHareketler(prev => [newHareket, ...prev]);

            setBayiler(prevBayiler => prevBayiler.map(bayi => {
                if (bayi.id === invoiceToPay.bayiId) {
                    return { ...bayi, bakiye: bayi.bakiye + invoiceToPay.total };
                }
                return bayi;
            }));
        }
    };

    const handleGetReport = () => {
        setView('reports');
    };
    
    const filteredInvoices = useMemo(() => {
        return invoices
            .filter(inv => inv.invoiceType === activeTab)
            .sort((a, b) => new Date(b.issueDate).getTime() - new Date(a.issueDate).getTime());
    }, [invoices, activeTab]);

    const financialStats = useMemo(() => {
        const today = new Date();
        const firstDayOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);
        const next30Days = new Date();
        next30Days.setDate(today.getDate() + 30);

        const overdueReceivables = invoices
            .filter(inv => inv.invoiceType === 'Giden' && inv.status === 'Gecikti')
            .reduce((sum, inv) => sum + inv.total, 0);
        
        const payablesDueIn30Days = invoices
            .filter(inv => inv.invoiceType === 'Gelen' && inv.status === 'Bekliyor' && new Date(inv.dueDate) <= next30Days)
            .reduce((sum, inv) => sum + inv.total, 0);

        const currentMonthRevenue = invoices
            .filter(inv => inv.invoiceType === 'Giden' && new Date(inv.issueDate) >= firstDayOfMonth)
            .reduce((sum, inv) => sum + inv.total, 0);
        
        return { overdueReceivables, payablesDueIn30Days, currentMonthRevenue };
    }, [invoices]);

    if (view === 'reports') {
        return <MuhasebeRaporlar invoices={invoices} bayiler={bayiler} suppliers={suppliers} onBack={() => setView('list')} />;
    }

    return (
        <div className="space-y-8">
            <div className="flex justify-between items-center">
                 <div></div>
                 <div className="flex space-x-2">
                     <button 
                        onClick={() => setIsSalesModalOpen(true)}
                        className="bg-sky-600 text-white font-semibold py-2 px-4 rounded-md hover:bg-sky-700 shadow-sm transition-all duration-150 hover:scale-105"
                    >
                        + Satış Faturası Ekle
                    </button>
                    <button 
                        onClick={() => setIsPurchaseModalOpen(true)}
                        className="bg-indigo-600 text-white font-semibold py-2 px-4 rounded-md hover:bg-indigo-700 shadow-sm transition-all duration-150 hover:scale-105"
                    >
                        + Alış Faturası Ekle
                    </button>
                    <button 
                        onClick={handleGetReport}
                        className="bg-white border border-slate-300 text-slate-700 font-semibold py-2 px-4 rounded-md hover:bg-slate-50 transition-colors"
                    >
                        Rapor Al
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <StatCard title="Vadesi Geçen Alacaklar" value={`₺${financialStats.overdueReceivables.toLocaleString('tr-TR', { minimumFractionDigits: 2 })}`} />
                <StatCard title="Ödenecek Borçlar (30 gün)" value={`₺${financialStats.payablesDueIn30Days.toLocaleString('tr-TR', { minimumFractionDigits: 2 })}`} />
                <StatCard title="Bu Ayki Ciro" value={`₺${financialStats.currentMonthRevenue.toLocaleString('tr-TR', { minimumFractionDigits: 2 })}`} />
            </div>

            {/* Faturalar */}
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                 <div className="p-2 border-b border-slate-200 bg-slate-50/50 flex items-center gap-2">
                    <button onClick={() => setActiveTab('Giden')} className={`px-4 py-2 font-medium text-sm rounded-md transition-colors ${activeTab === 'Giden' ? 'bg-sky-600 text-white shadow-sm' : 'text-slate-600 hover:bg-slate-100'}`}>Satış Faturaları (Giden)</button>
                    <button onClick={() => setActiveTab('Gelen')} className={`px-4 py-2 font-medium text-sm rounded-md transition-colors ${activeTab === 'Gelen' ? 'bg-sky-600 text-white shadow-sm' : 'text-slate-600 hover:bg-slate-100'}`}>Alış Faturaları (Gelen)</button>
                </div>
                <div className="overflow-x-auto">
                    <table className="min-w-full text-sm text-left text-slate-600">
                        <thead className="bg-slate-50 text-xs uppercase text-slate-400">
                            <tr>
                                <th scope="col" className="px-6 py-3 w-12"></th>
                                <th scope="col" className="px-6 py-3 font-medium">Fatura No</th>
                                <th scope="col" className="px-6 py-3 font-medium">Karşı Taraf</th>
                                <th scope="col" className="px-6 py-3 font-medium">Tarih</th>
                                <th scope="col" className="px-6 py-3 font-medium">Vade Tarihi</th>
                                <th scope="col" className="px-6 py-3 font-medium">Tutar</th>
                                <th scope="col" className="px-6 py-3 font-medium">Durum</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredInvoices.map((invoice) => (
                                <InvoiceRow 
                                    key={invoice.id} 
                                    invoice={invoice} 
                                    onMarkAsPaid={handleMarkAsPaid}
                                    isExpanded={!!expandedInvoiceIds[invoice.id]}
                                    onToggleExpand={handleToggleExpand}
                                />
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {isSalesModalOpen && (
                <AddInvoiceModal 
                    onClose={() => setIsSalesModalOpen(false)}
                    onAddInvoice={handleAddSalesInvoice}
                    bayiler={bayiler}
                    products={products}
                />
            )}
             {isPurchaseModalOpen && (
                <AddPurchaseInvoiceModal
                    onClose={() => setIsPurchaseModalOpen(false)}
                    onAddInvoice={handleAddPurchaseInvoice}
                    suppliers={suppliers}
                    products={products}
                />
            )}
        </div>
    );
};

export default Muhasebe;