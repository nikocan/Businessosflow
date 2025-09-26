
import React, { useState, useMemo, useCallback } from 'react';
import {
    ResponsiveContainer,
    ComposedChart,
    Area,
    Line,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    LineChart
} from 'recharts';
import type { AiInsight, CohortData, DailyData } from '../../types';
import { mockCohortData, mockDailyRevenue } from '../../data/mockData';
import { generateAnalyticsInsights } from '../../services/geminiService';
import Spinner from '../common/Spinner';

// --- ICONS ---
const TrendUpIcon: React.FC = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>;
const AnomalyIcon: React.FC = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>;
const RecommendationIcon: React.FC = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.375 3.375 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" /></svg>;

// --- SUB-COMPONENTS ---

const KpiCard: React.FC<{ title: string; value: string; sparkData: { value: number }[]; color: string; forecast?: boolean }> = ({ title, value, sparkData, color, forecast }) => (
    <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex justify-between items-center transition-all duration-300 hover:shadow-lg hover:border-sky-300">
        <div>
            <p className="text-sm text-slate-500">{title}</p>
            <p className={`text-2xl font-bold ${forecast ? 'text-sky-600' : 'text-slate-800'}`}>{value}</p>
        </div>
        <div className="w-24 h-12">
            <ResponsiveContainer width="100%" height="100%">
                <LineChart data={sparkData}>
                    <Tooltip
                        contentStyle={{ fontSize: '10px', padding: '2px 8px' }}
                        labelStyle={{ display: 'none' }}
                        formatter={(val: number) => [val, 'Değer']}
                    />
                    <Line type="monotone" dataKey="value" stroke={color} strokeWidth={2.5} dot={false} />
                </LineChart>
            </ResponsiveContainer>
        </div>
    </div>
);

const CohortAnalysis: React.FC<{ data: CohortData[] }> = ({ data }) => {
    const getColorForPercentage = (value: number | null) => {
        if (value === null) return 'bg-slate-100';
        if (value > 60) return 'bg-emerald-500';
        if (value > 40) return 'bg-emerald-400';
        if (value > 20) return 'bg-emerald-300';
        if (value > 10) return 'bg-emerald-200';
        return 'bg-emerald-100';
    };

    return (
        <div className="overflow-x-auto">
            <table className="min-w-full text-xs text-center">
                <thead>
                    <tr className="text-slate-500">
                        <th className="p-2 font-medium text-left">Kohort</th>
                        <th className="p-2 font-medium">Yeni Kullanıcı</th>
                        {data[0]?.retention.map((_, index) => <th key={index} className="p-2 font-medium">Hafta {index}</th>)}
                    </tr>
                </thead>
                <tbody className="text-slate-700">
                    {data.map((row) => (
                        <tr key={row.cohort} className="hover:bg-slate-50">
                            <td className="p-2 font-semibold text-left">{row.cohort}</td>
                            <td className="p-2">{row.newUsers.toLocaleString()}</td>
                            {row.retention.map((value, index) => (
                                <td key={index} className="p-0.5">
                                    <div className={`w-full h-8 rounded-md flex items-center justify-center font-bold text-white/80 ${getColorForPercentage(value)}`}>
                                        {value !== null ? `${value}%` : ''}
                                    </div>
                                </td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

const ModernFunnel: React.FC = () => {
    const funnelData = [
        { name: 'Ürün Görüntüleme', value: 12450, color: '#0284c7' },
        { name: 'Sepete Ekleme', value: 4890, color: '#0ea5e9' },
        { name: 'Ödemeye Geçiş', value: 2120, color: '#38bdf8' },
        { name: 'Sipariş Tamamlama', value: 1650, color: '#7dd3fc' },
    ];
    const maxValue = funnelData[0].value;

    return (
        <div className="w-full h-full flex flex-col justify-center space-y-4 px-4">
            {funnelData.map((item, index) => {
                const prevValue = index > 0 ? funnelData[index - 1].value : 0;
                const conversionRate = prevValue > 0 ? ((item.value / prevValue) * 100).toFixed(1) : null;
                return (
                    <div key={item.name} className="relative">
                        {conversionRate && (
                            <div className="absolute -top-4 left-1/2 -translate-x-1/2 text-xs text-sky-700 font-semibold bg-sky-100 px-2 py-0.5 rounded-full">
                                ▼ {conversionRate}%
                            </div>
                        )}
                        <div className="group relative h-10 rounded-md flex items-center justify-between px-4" style={{ backgroundColor: item.color, width: `${(item.value / maxValue) * 100}%`, minWidth: '100px' }}>
                            <span className="text-sm font-semibold text-white">{item.name}</span>
                            <span className="text-lg font-bold text-white">{item.value.toLocaleString()}</span>
                        </div>
                    </div>
                );
            })}
        </div>
    );
};

const AiInsightsModule: React.FC<{ kpiSummary: string }> = ({ kpiSummary }) => {
    const [isLoading, setIsLoading] = useState(false);
    const [insights, setInsights] = useState<AiInsight[]>([]);

    const handleGenerateInsights = useCallback(async () => {
        setIsLoading(true);
        setInsights([]);
        const result = await generateAnalyticsInsights(kpiSummary);
        setInsights(result);
        setIsLoading(false);
    }, [kpiSummary]);

    const insightIcons: Record<AiInsight['type'], React.ReactElement> = {
        trend: <TrendUpIcon />,
        anomaly: <AnomalyIcon />,
        recommendation: <RecommendationIcon />,
    };

    const insightColors: Record<AiInsight['type'], string> = {
        trend: 'text-sky-600 bg-sky-100',
        anomaly: 'text-amber-600 bg-amber-100',
        recommendation: 'text-emerald-600 bg-emerald-100',
    };

    return (
        <div className="space-y-4">
            <button
                onClick={handleGenerateInsights}
                disabled={isLoading}
                className="w-full flex items-center justify-center gap-2 bg-sky-600 text-white font-semibold py-2.5 px-4 rounded-lg hover:bg-sky-700 disabled:bg-sky-400 disabled:cursor-not-allowed transition-all shadow-md hover:shadow-lg hover:scale-105"
            >
                {isLoading ? <Spinner size="sm"/> : <RecommendationIcon />}
                {isLoading ? "Analiz Ediliyor..." : "Yapay Zeka ile Analiz Et"}
            </button>
            <div className="space-y-3">
                {insights.map((insight, index) => (
                    <div key={index} className="bg-slate-50 border border-slate-200 p-3 rounded-lg flex items-start gap-3">
                        <div className={`p-2 rounded-full ${insightColors[insight.type]}`}>
                            {insightIcons[insight.type]}
                        </div>
                        <div>
                            <p className="font-semibold text-slate-800">{insight.title}</p>
                            <p className="text-sm text-slate-600">{insight.description}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

// --- MAIN COMPONENT ---

const Analytics: React.FC = () => {
    const kpiSummaryForAI = useMemo(() => {
        const totalRevenue = mockDailyRevenue.reduce((sum, day) => sum + day.revenue, 0);
        const conversionRate = 3.4; // Sample
        const aov = 185.50; // Sample
        return `Son 30 günün özeti: Toplam Gelir: ₺${totalRevenue.toFixed(0)}, Dönüşüm Oranı: %${conversionRate}, Ortalama Sipariş Değeri: ₺${aov}.`;
    }, []);
    
    const revenueData = useMemo(() => {
        const last30Days = mockDailyRevenue.slice(-30);
        const lastActualDay = last30Days[last30Days.length - 1];
        
        // Generate forecast data
        const forecast = Array.from({length: 10}).map((_, i) => {
            const date = new Date();
            date.setDate(new Date().getDate() + i + 1);
            const trend = (lastActualDay.revenue - last30Days[0].revenue) / 30;
            const forecastRevenue = lastActualDay.revenue + trend * (i + 1) + (Math.random() - 0.5) * 200;
            return {
                date: date.toLocaleDateString('tr-CA', { month: 'short', day: 'numeric' }),
                revenue: i === 0 ? lastActualDay.revenue : null, // Connect forecast to actual
                profit: null,
                forecast: forecastRevenue > 0 ? forecastRevenue : 0,
            };
        });
        
        return [...last30Days.map(d => ({...d, forecast: null})), ...forecast];
    }, []);

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                <div>
                     {/* Dynamic header content is in App.tsx */}
                </div>
                <div className="flex items-center gap-1 bg-white border border-slate-200 p-1 rounded-lg">
                    {['7 Gün', '30 Gün', '3 Ay', '1 Yıl'].map(range => (
                        <button key={range} className={`px-3 py-1 text-sm font-medium rounded-md transition-colors ${range === '30 Gün' ? 'bg-sky-600 text-white shadow-sm' : 'text-slate-600 hover:bg-slate-100'}`}>
                            {range}
                        </button>
                    ))}
                </div>
            </div>

            {/* KPI Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <KpiCard title="Toplam Gelir" value={`₺${mockDailyRevenue.reduce((s,d)=>s+d.revenue, 0).toLocaleString('tr-TR', {maximumFractionDigits:0})}`} sparkData={mockDailyRevenue.map(d=>({value: d.revenue}))} color="#0284c7" />
                <KpiCard title="Dönüşüm Oranı" value="3.4%" sparkData={mockDailyRevenue.map(d=>({value: 3 + Math.random()}))} color="#10b981" />
                <KpiCard title="Ort. Sipariş Değeri" value="₺185.50" sparkData={mockDailyRevenue.map(d=>({value: 180 + Math.random() * 10}))} color="#f59e0b" />
                <KpiCard title="Gelecek 30 Gün Satış Tahmini" value={`~₺${(revenueData[revenueData.length-1].forecast ?? 0).toLocaleString('tr-TR', {maximumFractionDigits:0})}`} sparkData={revenueData.filter(d => d.forecast !== null).map(d => ({value: d.forecast ?? 0}))} color="#38bdf8" forecast />
            </div>

            {/* Main Chart */}
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
                <div className="lg:col-span-3 bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                    <h2 className="text-lg font-semibold text-slate-800 mb-4">Gelir ve Kâr Analizi</h2>
                    <div className="h-80">
                        <ResponsiveContainer width="100%" height="100%">
                             <ComposedChart data={revenueData}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                                <XAxis dataKey="date" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                                <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                                <Tooltip contentStyle={{ backgroundColor: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '0.75rem' }} />
                                <Legend wrapperStyle={{fontSize: '14px'}} />
                                <defs>
                                    <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.4}/>
                                    <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0}/>
                                    </linearGradient>
                                </defs>
                                <Area type="monotone" dataKey="revenue" name="Gelir" stroke="#0284c7" strokeWidth={2} fill="url(#colorRevenue)" />
                                <Line type="monotone" dataKey="profit" name="Kâr" stroke="#10b981" strokeWidth={2} dot={false} />
                                <Line type="monotone" dataKey="forecast" name="Tahmin" stroke="#f59e0b" strokeWidth={2} strokeDasharray="5 5" dot={false} />
                            </ComposedChart>
                        </ResponsiveContainer>
                    </div>
                </div>
                 <div className="lg:col-span-2 bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                    <h2 className="text-lg font-semibold text-slate-800 mb-4">AI Destekli Analiz</h2>
                    <AiInsightsModule kpiSummary={kpiSummaryForAI} />
                </div>
            </div>

            {/* Cohort and Funnel */}
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
                <div className="lg:col-span-3 bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                    <h2 className="text-lg font-semibold text-slate-800 mb-4">Müşteri Kohort Analizi</h2>
                    <CohortAnalysis data={mockCohortData} />
                </div>
                <div className="lg:col-span-2 bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                    <h2 className="text-lg font-semibold text-slate-800 mb-4">Dönüşüm Hunisi</h2>
                    <ModernFunnel />
                </div>
            </div>

        </div>
    );
};

export default Analytics;