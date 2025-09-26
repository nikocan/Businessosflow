import React from 'react';

const tasks = [
    'Destek taleplerini yanıtla',
    'Satış raporunu hazırla',
];

const TasksWidget: React.FC = () => {
    return (
        <div className="bg-white/90 backdrop-blur-lg p-6 rounded-3xl border border-white/50 shadow-md">
            <div className="flex justify-between items-center mb-4">
                <h3 className="font-bold text-slate-800 text-lg">Görevler</h3>
                <button className="w-7 h-7 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-600 transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5">
                        <path fillRule="evenodd" d="M7.21 14.77a.75.75 0 01.02-1.06L11.168 10 7.23 6.29a.75.75 0 111.04-1.08l4.5 4.25a.75.75 0 010 1.08l-4.5 4.25a.75.75 0 01-1.06-.02z" clipRule="evenodd" />
                    </svg>
                </button>
            </div>
            <div className="space-y-3">
                {tasks.map((task, index) => (
                    <div key={index} className="flex items-start gap-3">
                        <div className="w-4 h-4 mt-1 rounded-full border-2 border-slate-400 flex-shrink-0"></div>
                        <p className="font-medium text-slate-700">{task}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default TasksWidget;
