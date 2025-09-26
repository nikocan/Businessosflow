import React from 'react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
// FIX: Replaced non-existent UsersIcon with UserGroupIcon.
import { PackageIcon, UserGroupIcon, MegaphoneIcon, DocumentChartBarIcon } from '../common/Icons';

const salesData = [
  { name: 'Ocak', sales: 4000 },
  { name: 'Şubat', sales: 3000 },
  { name: 'Mart', sales: 5000 },
  { name: 'Nisan', sales: 4500 },
  { name: 'Mayıs', sales: 6000 },
  { name: 'Haziran', sales: 5500 },
  { name: 'Temmuz', sales: 7000 },
];

const StatCard: React.FC<{ title: string; value: string; change?: string; changeType?: 'up' | 'down'; icon: React.ReactElement; colorClass: string; }> = ({ title, value, change, changeType, icon, colorClass }) => (
    <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-lg flex items-center space-x-4 transition-all duration-300 hover:shadow-xl hover:border-slate-300">
        <div className={`p-3 rounded-full ${colorClass}`}>
            {icon}
        </div>
        <div>
            <p className="text-sm text-slate-500 font-medium">{title}</p>
            <p className="text-2xl font-bold text-slate-800">{value}</p>
            {change && changeType && (
                <div className="flex items-center text-xs mt-1">
                    <span className={`flex items-center font-semibold ${changeType === 'up' ? 'text-emerald-600' : 'text-red-600'}`}>
                        {changeType === 'up' ? 
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" /></svg> :
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                        }
                        {change}
                    </span>
                    <span className="text-slate-500 ml-1">geçen aya göre</span>
                </div>
            )}
        </div>
    </div>
);

const QuickActionButton: React.FC<{ label: string; icon: React.ReactElement }> = ({ label, icon }) => (
    <button className="flex flex-col items-center justify-center space-y-2 bg-slate-50 hover:bg-slate-100 p-4 rounded-2xl transition-all duration-200 border border-slate-200 hover:border-sky-400 hover:scale-105 active:scale-95">
        {icon}
        <span className="text-sm font-semibold text-slate-600">{label}</span>
    </button>
);


const Dashboard: React.FC = () => {
    return (
        <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard title="Toplam Satış" value="₺125,430" change="+12.5%" changeType="up" icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>} colorClass="bg-emerald-100 text-emerald-600" />
                <StatCard title="Yeni Siparişler" value="215" change="-2.1%" changeType="down" icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" /></svg>} colorClass="bg-red-100 text-red-600" />
                <StatCard title="Yanıt Bekleyenler" value="12" icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>} colorClass="bg-sky-100 text-sky-600" />
                <StatCard title="Bekleyen İzin Talepleri" value="3" icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>} colorClass="bg-amber-100 text-amber-600" />
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-slate-200/80 shadow-lg">
                    <h2 className="text-xl font-semibold mb-4 text-slate-800">Aylık Satış Performansı</h2>
                    <div className="h-80">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={salesData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                                <defs>
                                    <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.4}/>
                                        <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0}/>
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                                <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} />
                                <YAxis stroke="#94a3b8" fontSize={12} />
                                <Tooltip
                                    contentStyle={{ backgroundColor: '#ffffff', border: '1px solid #e2e8f0', color: '#334155', borderRadius: '0.75rem', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)' }}
                                    itemStyle={{ color: '#334155' }}
                                    labelStyle={{ color: '#64748b' }}
                                />
                                <Area type="monotone" dataKey="sales" stroke="#0284c7" strokeWidth={2.5} fillOpacity={1} fill="url(#colorSales)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-lg">
                    <h2 className="text-xl font-semibold mb-4 text-slate-800">Hızlı Eylemler</h2>
                    <div className="grid grid-cols-2 gap-4">
                        <QuickActionButton label="Yeni Sipariş" icon={<PackageIcon className="h-8 w-8 text-sky-600" />} />
                        {/* FIX: Replaced non-existent UsersIcon with UserGroupIcon. */}
                        <QuickActionButton label="Yeni Bayi" icon={<UserGroupIcon className="h-8 w-8 text-sky-600" />} />
                        <QuickActionButton label="Yeni Kampanya" icon={<MegaphoneIcon className="h-8 w-8 text-sky-600" />} />
                        <QuickActionButton label="Rapor Oluştur" icon={<DocumentChartBarIcon className="h-8 w-8 text-sky-600" />} />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
