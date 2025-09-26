import React from 'react';

const messages = [
    { name: 'Leta Demir', unread: 14, avatar: 'LD' },
    { name: 'Elit Kaya', unread: 14, avatar: 'EK' },
];

const MessagesWidget: React.FC = () => {
    return (
        <div className="bg-white/90 backdrop-blur-lg p-6 rounded-3xl border border-white/50 shadow-md">
            <h3 className="font-bold text-slate-800 text-lg mb-4">Mesajlar</h3>
            <div className="flex justify-between items-baseline mb-4">
                <p className="font-semibold text-slate-700">16 okunmamış</p>
                <p className="text-sm text-slate-500">10g</p>
            </div>
            <div className="space-y-3">
                {messages.map((msg, index) => (
                    <div key={index} className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                             <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center font-semibold text-slate-600 text-sm">
                                {msg.avatar}
                            </div>
                            <p className="font-semibold text-slate-700">{msg.name}</p>
                        </div>
                        <div className="flex items-center gap-2">
                            <span className="text-sm text-slate-500">{msg.unread}</span>
                             <div className="w-2.5 h-2.5 bg-blue-500 rounded-full"></div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default MessagesWidget;
