
import React from 'react';
import type { Employee, LeaveRequest, BonusRule } from '../../types';
import { mockEmployees, mockLeaveRequests, mockBonusRules } from '../../data/mockData';

const getStatusColor = (status: Employee['status'] | LeaveRequest['status']) => {
    switch (status) {
        case 'Aktif':
        case 'Onaylandı':
            return 'bg-green-100 text-green-700';
        case 'İzinli':
        case 'Bekliyor':
            return 'bg-yellow-100 text-yellow-700';
        case 'Ayrıldı':
        case 'Reddedildi':
            return 'bg-red-100 text-red-700';
        default:
            return 'bg-slate-100 text-slate-600';
    }
};


const Personel: React.FC = () => {
    return (
        <div className="space-y-8">
            <div className="flex justify-between items-center">
                 {/* <h1 className="text-3xl font-bold text-slate-800">Personel Yönetimi (İK)</h1> */}
                 <div></div>
                <button className="bg-indigo-600 text-white font-semibold py-2 px-4 rounded-md hover:bg-indigo-700 shadow-sm">
                    + Yeni Personel Ekle
                </button>
            </div>
            
            {/* Çalışanlar Listesi */}
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                 <h2 className="text-xl font-semibold text-slate-800 p-4 border-b border-slate-200">Çalışanlar</h2>
                <div className="overflow-x-auto">
                    <table className="min-w-full text-sm text-left text-slate-600">
                        <thead className="bg-slate-50 text-xs uppercase text-slate-400">
                            <tr>
                                <th scope="col" className="px-6 py-3 font-medium">Personel Adı</th>
                                <th scope="col" className="px-6 py-3 font-medium">Rol</th>
                                <th scope="col" className="px-6 py-3 font-medium">İletişim</th>
                                <th scope="col" className="px-6 py-3 font-medium">Durum</th>
                            </tr>
                        </thead>
                        <tbody>
                            {mockEmployees.map((employee) => (
                                <tr key={employee.id} className="border-b border-slate-200 hover:bg-slate-50">
                                    <td className="px-6 py-4 font-medium text-slate-900">{employee.name}</td>
                                    <td className="px-6 py-4">{employee.role}</td>
                                    <td className="px-6 py-4">
                                        <div className="text-slate-700">{employee.email}</div>
                                        <div className="text-slate-500">{employee.phone}</div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(employee.status)}`}>
                                            {employee.status}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* İzin Talepleri */}
                <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                    <h2 className="text-xl font-semibold text-slate-800 p-4 border-b border-slate-200">İzin Talepleri</h2>
                    <ul className="divide-y divide-slate-200">
                        {mockLeaveRequests.map(req => (
                            <li key={req.id} className="p-4 flex justify-between items-center hover:bg-slate-50">
                                <div>
                                    <p className="font-semibold text-slate-800">{req.employeeName}</p>
                                    <p className="text-xs text-slate-500">{req.type} | {req.startDate} - {req.endDate}</p>
                                </div>
                                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(req.status)}`}>
                                    {req.status}
                                </span>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Prim Kuralları */}
                 <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                    <h2 className="text-xl font-semibold text-slate-800 p-4 border-b border-slate-200">Prim Kuralları</h2>
                     <ul className="divide-y divide-slate-200">
                        {mockBonusRules.map(rule => (
                            <li key={rule.id} className="p-4 flex justify-between items-center hover:bg-slate-50">
                                <div>
                                    <p className="font-semibold text-slate-800">{rule.name}</p>
                                    <p className="text-xs text-slate-500">{rule.description}</p>
                                </div>
                                <span className={`px-2 py-1 rounded-full text-xs font-medium ${rule.active ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-600'}`}>
                                    {rule.active ? 'Aktif' : 'Pasif'}
                                </span>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>

        </div>
    );
};

export default Personel;