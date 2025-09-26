import React, { useState, useMemo, useCallback, Fragment, useEffect } from 'react';
// FIX: Imported CartesianGrid to resolve chart rendering errors.
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, PieChart, Pie, Cell, Legend, CartesianGrid } from 'recharts';
import { analyzeCustomerIntent } from '../../services/geminiService';
import Spinner from '../common/Spinner';
import type { Message, Customer, CustomerIntent, SocialChannel, MessageSource, ResponseStatus } from '../../types';
import { mockMessages, mockSocialChannels, mockProducts, mockCustomers } from '../../data/mockData';
import { 
    SparklesIcon, IdentificationIcon, InstagramIconSvg, FacebookIconSvg, WhatsAppIconSvg, TikTokIconSvg, ChatBubbleOvalLeftEllipsisIcon,
    InboxStackIcon, ClockIcon, FaceSmileIcon, FaceFrownIcon, ChartPieIcon, CheckCircleIcon, UserCircleIcon
} from '../common/Icons';

const potentialColors: Record<Message['potential'], string> = {
    'Yüksek': 'bg-red-500 border-2 border-white',
    'Orta': 'bg-amber-500 border-2 border-white',
    'Düşük': 'bg-green-500 border-2 border-white',
};

const responseStatusColors: Record<ResponseStatus, string> = {
    'Bekliyor': 'bg-amber-100 text-amber-700',
    'Yanıtlandı': 'bg-sky-100 text-sky-700',
    'Kapandı': 'bg-slate-100 text-slate-600',
}

const ChannelIcon: React.FC<{ source: MessageSource; className?: string }> = ({ source, className = "w-5 h-5" }) => {
    switch (source) {
        case 'instagram': return <InstagramIconSvg className={className} />;
        case 'facebook': return <FacebookIconSvg className={className} />;
        case 'whatsapp': return <WhatsAppIconSvg className={className} />;
        case 'tiktok': return <TikTokIconSvg className={className} />;
        default: return <ChatBubbleOvalLeftEllipsisIcon className={className} />;
    }
};


// --- INBOX SUB-COMPONENTS ---

const MessageItem: React.FC<{ message: Message; isSelected: boolean; onSelect: () => void }> = ({ message, isSelected, onSelect }) => (
    <button onClick={onSelect} className={`w-full text-left p-3 rounded-xl transition-colors duration-150 ${isSelected ? 'bg-sky-100' : 'hover:bg-slate-100'}`}>
        <div className="flex items-start gap-3">
            <div className="relative flex-shrink-0">
                <img src={message.avatarUrl} alt={message.sender} className="w-10 h-10 rounded-full" />
                <div className={`absolute -bottom-1 -right-1`}>
                    <ChannelIcon source={message.source} className="w-5 h-5" />
                </div>
            </div>
            <div className="flex-1 min-w-0">
                <div className="flex justify-between items-baseline">
                    <p className="font-semibold text-slate-800 truncate">{message.sender}</p>
                    <p className="text-xs text-slate-400 flex-shrink-0">{new Date(message.timestamp).toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' })}</p>
                </div>
                <p className="text-sm text-slate-500 truncate">{message.preview}</p>
                 <div className="flex justify-between items-center mt-2">
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${responseStatusColors[message.responseStatus]}`}>{message.responseStatus}</span>
                    {message.assigneeAvatar ? (
                        <img src={message.assigneeAvatar} alt={message.assignee} title={`Sorumlu: ${message.assignee}`} className="w-5 h-5 rounded-full ring-1 ring-white" />
                    ) : (
                        // FIX: Wrapped UserCircleIcon in a div to apply the 'title' attribute, resolving a TypeScript error where 'title' was not a recognized prop on the icon component itself.
                        <div title="Atanmamış">
                            <UserCircleIcon className="w-5 h-5 text-slate-300"/>
                        </div>
                    )}
                 </div>
            </div>
        </div>
    </button>
);

const AiAnalysisPanel: React.FC<{ intent: CustomerIntent | null; isLoading: boolean }> = ({ intent, isLoading }) => {
    if (isLoading) return <div className="flex flex-col items-center justify-center h-full text-slate-500 p-4"><Spinner /><p className="mt-2 text-sm">AI Analiz Ediyor...</p></div>;
    if (!intent) return <div className="flex items-center justify-center h-full text-slate-500 p-4 text-sm">Analiz verisi yok.</div>;

    const potentialColors: Record<string, string> = { 'Yüksek': 'bg-purple-100 text-purple-800', 'Orta': 'bg-amber-100 text-amber-800', 'Düşük': 'bg-slate-100 text-slate-800' };
    const emotionColors: Record<string, string> = { 'Pozitif': 'bg-emerald-100 text-emerald-800', 'Negatif': 'bg-red-100 text-red-800', 'Nötr': 'bg-slate-100 text-slate-800' };

    return (
        <div className="p-4 space-y-4 animate-fade-in text-sm">
            <div className="grid grid-cols-2 gap-3">
                <div><p className="text-xs text-slate-500">Duygu</p><span className={`px-2 py-1 rounded-lg text-xs font-semibold ${emotionColors[intent.duygu]}`}>{intent.duygu}</span></div>
                <div><p className="text-xs text-slate-500">Niyet</p><span className="px-2 py-1 rounded-lg text-xs font-semibold bg-slate-100 text-slate-800 capitalize">{intent.intent}</span></div>
                <div><p className="text-xs text-slate-500">Potansiyel</p><span className={`px-2 py-1 rounded-lg text-xs font-semibold ${potentialColors[intent.potansiyel]}`}>{intent.potansiyel}</span></div>
                <div><p className="text-xs text-slate-500">Aciliyet</p><span className="px-2 py-1 rounded-lg text-xs font-semibold bg-slate-100 text-slate-800 capitalize">{intent.aciliyet}</span></div>
            </div>
             <div>
                <p className="text-xs text-slate-500 mb-1">Anahtar Kelimeler</p>
                <div className="flex flex-wrap gap-1.5">
                    {intent.anahtarKelimeler.map(kw => (
                        <span key={kw} className="px-2 py-0.5 text-xs font-medium rounded-md bg-white border border-slate-200 text-slate-600">{kw}</span>
                    ))}
                </div>
            </div>
        </div>
    );
};

const CustomerInfoPanel: React.FC<{ customer: Customer | undefined }> = ({ customer }) => {
    if (!customer) {
        return <div className="p-4 text-center text-sm text-slate-500">Müşteri bilgisi bulunamadı.</div>;
    }
    
    return (
        <div className="p-4 space-y-3 animate-fade-in text-sm">
            <div className="flex items-center gap-3">
                <span className="font-semibold text-slate-800">{customer.name}</span>
                <div className="flex gap-1.5">
                    {customer.tags.map(tag => (
                        <span key={tag} className="px-2 py-0.5 text-xs font-medium rounded-md bg-sky-100 text-sky-800">{tag}</span>
                    ))}
                </div>
            </div>
            <div className="text-slate-600">
                <p>{customer.email}</p>
                <p>{customer.phone}</p>
            </div>
            <div className="grid grid-cols-2 gap-3 pt-2 border-t border-slate-200">
                <div><p className="text-xs text-slate-500">Toplam Harcama</p><p className="font-semibold text-slate-800">₺{customer.totalSpent.toFixed(2)}</p></div>
                <div><p className="text-xs text-slate-500">Son Sipariş</p><p className="font-semibold text-slate-800">{customer.lastOrder}</p></div>
            </div>
        </div>
    );
};

// --- DASHBOARD SUB-COMPONENTS ---
const KpiCard: React.FC<{ title: string; value: string; icon: React.ReactElement }> = ({ title, value, icon }) => (
    <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-lg flex items-center space-x-4">
        <div className="p-3 rounded-full bg-sky-100 text-sky-600">
            {icon}
        </div>
        <div>
            <p className="text-sm text-slate-500">{title}</p>
            <p className="text-2xl font-bold text-slate-800">{value}</p>
        </div>
    </div>
);

const Dashboard: React.FC<{ messages: Message[] }> = ({ messages }) => {
    const kpiData = useMemo(() => {
        if (messages.length === 0) {
            return { total: 0, avgResponse: 0, positive: 0, negative: 0 };
        }
        const total = messages.length;
        const avgResponse = messages.reduce((sum, msg) => sum + msg.responseTime, 0) / total;
        const positive = (messages.filter(m => m.sentiment === 'Pozitif').length / total) * 100;
        const negative = (messages.filter(m => m.sentiment === 'Negatif').length / total) * 100;
        return { total, avgResponse, positive, negative };
    }, [messages]);

    const weeklyVolumeData = useMemo(() => {
        const last7Days = Array.from({ length: 7 }, (_, i) => {
            const d = new Date();
            d.setDate(d.getDate() - i);
            return d.toLocaleDateString('tr-TR', { weekday: 'short' });
        }).reverse();

        const dataMap = last7Days.reduce((acc, day) => {
            acc[day] = 0;
            return acc;
        }, {} as Record<string, number>);

        messages.forEach(msg => {
            const msgDate = new Date(msg.timestamp);
            const today = new Date();
            const diffDays = Math.ceil((today.getTime() - msgDate.getTime()) / (1000 * 3600 * 24));
            if (diffDays <= 7) {
                const dayName = msgDate.toLocaleDateString('tr-TR', { weekday: 'short' });
                if (dataMap[dayName] !== undefined) {
                    dataMap[dayName]++;
                }
            }
        });
        
        return last7Days.map(day => ({ name: day, Mesajlar: dataMap[day] }));
    }, [messages]);

    const sentimentData = useMemo(() => {
        const counts = messages.reduce((acc, msg) => {
            acc[msg.sentiment] = (acc[msg.sentiment] || 0) + 1;
            return acc;
        }, {} as Record<string, number>);
        return Object.entries(counts).map(([name, value]) => ({ name, value }));
    }, [messages]);

    const channelData = useMemo(() => {
        const counts = messages.reduce((acc, msg) => {
            const channelName = msg.source.charAt(0).toUpperCase() + msg.source.slice(1);
            acc[channelName] = (acc[channelName] || 0) + 1;
            return acc;
        }, {} as Record<string, number>);
        return Object.entries(counts).map(([name, value]) => ({ name, value }));
    }, [messages]);
    
    const SENTIMENT_COLORS = { 'Pozitif': '#10b981', 'Negatif': '#ef4444', 'Nötr': '#64748b' };

    return (
        <div className="space-y-6 animate-fade-in">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <KpiCard title="Toplam Mesaj" value={kpiData.total.toString()} icon={<InboxStackIcon className="w-6 h-6" />} />
                <KpiCard title="Ort. Yanıt Süresi" value={`${kpiData.avgResponse.toFixed(0)} dk`} icon={<ClockIcon className="w-6 h-6" />} />
                <KpiCard title="Pozitif Duygu Oranı" value={`${kpiData.positive.toFixed(1)}%`} icon={<FaceSmileIcon className="w-6 h-6" />} />
                <KpiCard title="Negatif Duygu Oranı" value={`${kpiData.negative.toFixed(1)}%`} icon={<FaceFrownIcon className="w-6 h-6" />} />
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-lg h-80">
                    <h3 className="font-semibold text-slate-700 mb-4">Mesaj Hacmi (Son 7 Gün)</h3>
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={weeklyVolumeData} margin={{ top: 5, right: 20, left: -10, bottom: 20 }}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} />
                            <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                            <YAxis tick={{ fontSize: 12 }} />
                            <Tooltip cursor={{ fill: 'rgba(2, 132, 199, 0.1)' }}/>
                            <Bar dataKey="Mesajlar" fill="#0284c7" />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
                <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-lg h-80">
                    <h3 className="font-semibold text-slate-700 mb-4">Duygu Dağılımı</h3>
                    <ResponsiveContainer width="100%" height="100%">
                        <PieChart margin={{ top: -20, right: 0, left: 0, bottom: 0 }}>
                            <Pie data={sentimentData} cx="50%" cy="50%" innerRadius={60} outerRadius={80} fill="#8884d8" paddingAngle={5} dataKey="value" nameKey="name">
                                {sentimentData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={SENTIMENT_COLORS[entry.name as keyof typeof SENTIMENT_COLORS]} />
                                ))}
                            </Pie>
                            <Tooltip />
                            <Legend wrapperStyle={{fontSize: "14px"}}/>
                        </PieChart>
                    </ResponsiveContainer>
                </div>
                 <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-lg h-80 lg:col-span-2">
                    <h3 className="font-semibold text-slate-700 mb-4">Kanallara Göre Mesajlar</h3>
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={channelData} layout="vertical" margin={{ top: 5, right: 20, left: 10, bottom: 20 }}>
                            <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                            <XAxis type="number" tick={{ fontSize: 12 }} />
                            <YAxis type="category" dataKey="name" tick={{ fontSize: 12 }} width={80} />
                            <Tooltip cursor={{ fill: 'rgba(2, 132, 199, 0.1)' }}/>
                            <Bar dataKey="value" name="Mesaj Sayısı" fill="#0ea5e9" barSize={20} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
    );
};

// --- MAIN WRAPPER COMPONENT ---

const SocialMedia: React.FC = () => {
    const [view, setView] = useState<'inbox' | 'dashboard'>('inbox');
    const [messages, setMessages] = useState<Message[]>([]);
    const [channels] = useState<SocialChannel[]>(mockSocialChannels);
    const [selectedMessage, setSelectedMessage] = useState<Message | null>(null);
    const [aiIntent, setAiIntent] = useState<CustomerIntent | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [isSending, setIsSending] = useState<boolean>(false);
    const [activeChannelFilter, setActiveChannelFilter] = useState<MessageSource | 'all'>('all');
    const [activeTab, setActiveTab] = useState<'ai' | 'customer'>('ai');
    const [replyText, setReplyText] = useState('');
    const [conversationHistory, setConversationHistory] = useState<Message[]>([]);
    
    const productCatalog = useMemo(() => mockProducts.map(p => p.name), []);
    const customerMap = useMemo(() => mockCustomers.reduce((acc, curr) => {
        acc[curr.id] = curr;
        return acc;
    }, {} as Record<string, Customer>), []);

    const handleSelectMessage = useCallback(async (msg: Message) => {
        if (selectedMessage?.id === msg.id) return;
        setSelectedMessage(msg);
        setConversationHistory([msg]);
        setIsLoading(true);
        setAiIntent(null);
        setActiveTab('ai');
        
        const intentResult = await analyzeCustomerIntent(msg.fullText, productCatalog);
        setAiIntent(intentResult);

        setIsLoading(false);
    }, [productCatalog, selectedMessage?.id]);
    
    useEffect(() => {
        const timer = setTimeout(() => {
            setMessages(mockMessages);
            if (mockMessages.length > 0 && !selectedMessage) {
                handleSelectMessage(mockMessages[0]);
            } else {
                 setIsLoading(false);
            }
        }, 1500); // Simulate network delay

        return () => clearTimeout(timer);
    }, [handleSelectMessage, selectedMessage]);

    const handleSendMessage = useCallback(() => {
        if (replyText.trim() === '' || !selectedMessage || isSending) return;
        
        setIsSending(true);

        const myReply: Message = {
            id: Date.now(),
            sender: 'Siz',
            preview: replyText.substring(0, 30),
            fullText: replyText,
            timestamp: new Date().toISOString(),
            avatarUrl: '', // Not needed for user's own message bubble
            source: selectedMessage.source,
            customerId: selectedMessage.customerId,
            potential: 'Düşük',
            tags: [],
            sentiment: 'Nötr',
            responseTime: 0,
            responseStatus: 'Yanıtlandı',
        };

        setConversationHistory(prev => [...prev, myReply]);
        setReplyText('');

        // Simulate customer reply
        setTimeout(() => {
            if (selectedMessage) {
                const customerReply: Message = {
                    id: Date.now() + 1,
                    sender: selectedMessage.sender,
                    preview: 'Anladım, teşekkürler!',
                    fullText: 'Anladım, teşekkürler! Hemen inceliyorum.',
                    timestamp: new Date().toISOString(),
                    avatarUrl: selectedMessage.avatarUrl,
                    source: selectedMessage.source,
                    customerId: selectedMessage.customerId,
                    potential: 'Düşük',
                    tags: [],
                    sentiment: 'Pozitif',
                    responseTime: 1,
                    responseStatus: 'Bekliyor',
                };
                setConversationHistory(prev => [...prev, customerReply]);
                setIsSending(false);
            }
        }, 1500);

    }, [replyText, selectedMessage, isSending]);

    const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSendMessage();
        }
    };
    
    const handleUseAIReply = useCallback(() => {
        if (aiIntent?.suggestedReply) {
            setReplyText(aiIntent.suggestedReply);
        }
    }, [aiIntent]);

    const filteredMessages = useMemo(() => {
        if (activeChannelFilter === 'all') return messages;
        return messages.filter(m => m.source === activeChannelFilter);
    }, [messages, activeChannelFilter]);
    
    const selectedCustomer = useMemo(() => {
        if (!selectedMessage) return undefined;
        return customerMap[selectedMessage.customerId];
    }, [selectedMessage, customerMap]);
    
    const InboxView = () => (
         <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-[calc(100vh-17rem)]">
             <div className="lg:col-span-4 bg-white rounded-2xl p-3 border border-slate-200/80 shadow-lg flex flex-col">
                 <h2 className="font-bold text-slate-800 mb-2 px-1">Gelen Kutusu ({filteredMessages.length})</h2>
                  {isLoading && messages.length === 0 ? (
                     <div className="flex flex-col items-center justify-center h-full text-slate-500"><Spinner /><p className="mt-2 text-sm">Mesajlar yükleniyor...</p></div>
                 ) : (
                     <div className="flex-1 space-y-1 overflow-y-auto -mr-1 pr-1">
                          {filteredMessages.map(msg => (<MessageItem key={msg.id} message={msg} isSelected={selectedMessage?.id === msg.id} onSelect={() => handleSelectMessage(msg)} />))}
                     </div>
                 )}
             </div>

             <div className="lg:col-span-8 bg-white rounded-2xl border border-slate-200/80 shadow-lg flex flex-col">
                 {selectedMessage ? (
                      <Fragment>
                          <div className="p-4 flex-1 overflow-y-auto space-y-4">
                              {conversationHistory.map((message) => {
                                 const isUserReply = message.sender !== selectedMessage.sender;
                                 return (
                                     <div key={message.id} className={`flex items-end gap-3 max-w-xl ${isUserReply ? 'justify-start' : 'ml-auto justify-end'}`}>
                                         {!isUserReply && (
                                             <img src={message.avatarUrl} alt={message.sender} className="w-8 h-8 rounded-full flex-shrink-0" />
                                         )}
                                         <div className="max-w-md">
                                             <p className={`text-sm p-3 rounded-2xl mt-1 break-words ${isUserReply ? 'bg-slate-200 text-slate-800 rounded-bl-none' : 'bg-sky-600 text-white rounded-br-none'}`}>
                                                 {message.fullText}
                                             </p>
                                         </div>
                                     </div>
                                 );
                             })}
                          </div>
                          <div className="border-t border-slate-200 p-4">
                              <div className="relative">
                                  <textarea 
                                      className="w-full border-slate-300 rounded-xl p-3 pr-24 text-sm focus:ring-sky-500 focus:border-sky-500 transition" 
                                      rows={2} 
                                      placeholder="Cevabınızı buraya yazın..." 
                                      value={replyText} 
                                      onChange={(e) => setReplyText(e.target.value)} 
                                      onKeyDown={handleKeyDown}
                                  />
                                  <button 
                                      onClick={handleSendMessage} 
                                      disabled={!replyText.trim() || isSending} 
                                      className="absolute right-2 bottom-2 bg-sky-600 text-white font-semibold py-2 px-5 rounded-lg hover:bg-sky-700 disabled:opacity-50 transition-all text-sm active:scale-95"
                                  >
                                      {isSending ? '...' : 'Gönder'}
                                  </button>
                              </div>
                             {aiIntent?.suggestedReply && !isLoading && (
                                 <div className="mt-2 text-left">
                                     <button onClick={handleUseAIReply} className="bg-amber-100 text-amber-800 text-xs font-semibold py-1.5 px-3 rounded-md hover:bg-amber-200 transition-colors flex items-center gap-1.5">
                                         <SparklesIcon className="w-4 h-4" /> AI Yanıtı Kullan
                                     </button>
                                 </div>
                             )}
                          </div>
                          <div className="border-t border-slate-200 bg-slate-50/70 rounded-b-2xl">
                              <div className="flex border-b border-slate-200">
                                  <button onClick={() => setActiveTab('ai')} className={`flex-1 p-3 text-sm font-semibold flex items-center justify-center gap-2 ${activeTab === 'ai' ? 'bg-white text-sky-600' : 'text-slate-500 hover:bg-slate-100'}`}><SparklesIcon className="w-5 h-5" /> AI Analizi</button>
                                  <button onClick={() => setActiveTab('customer')} className={`flex-1 p-3 text-sm font-semibold flex items-center justify-center gap-2 ${activeTab === 'customer' ? 'bg-white text-sky-600' : 'text-slate-500 hover:bg-slate-100'}`}><IdentificationIcon className="w-5 h-5"/> Müşteri Bilgileri</button>
                              </div>
                              <div className="min-h-[150px]">
                                  {activeTab === 'ai' ? <AiAnalysisPanel intent={aiIntent} isLoading={isLoading} /> : <CustomerInfoPanel customer={selectedCustomer} />}
                              </div>
                          </div>
                      </Fragment>
                 ) : (
                      <div className="flex items-center justify-center h-full text-slate-500">{isLoading ? <Spinner /> : 'Görüntülemek için bir mesaj seçin.'}</div>
                 )}
             </div>
         </div>
    );
    
    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                 <div className="flex items-center gap-1 bg-slate-200/80 p-1 rounded-xl">
                    <button onClick={() => setView('inbox')} className={`px-4 py-2 font-semibold text-sm rounded-lg transition-all ${view === 'inbox' ? 'bg-white text-sky-600 shadow-md' : 'text-slate-600 hover:bg-slate-300/50'}`}>Gelen Kutusu</button>
                    <button onClick={() => setView('dashboard')} className={`px-4 py-2 font-semibold text-sm rounded-lg transition-all ${view === 'dashboard' ? 'bg-white text-sky-600 shadow-md' : 'text-slate-600 hover:bg-slate-300/50'}`}>Pano</button>
                </div>
            </div>
            
            {view === 'inbox' ? <InboxView /> : <Dashboard messages={messages} />}
        </div>
    );
};

export default SocialMedia;