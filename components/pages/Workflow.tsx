import React, { useState } from 'react';
import type { Workflow, WorkflowTriggerType, WorkflowActionType } from '../../types';
import { mockWorkflows } from '../../data/mockData';
import {
    BoltIcon,
    PackageIcon,
    ExclamationTriangleIcon,
    UserGroupIcon,
    ArrowRightIcon,
    EnvelopeIcon,
    ClipboardDocumentCheckIcon,
    SlackIcon,
    TrashIcon,
    PencilIcon
} from '../common/Icons';

// Sub-component for the toggle switch
const ToggleSwitch: React.FC<{ enabled: boolean; onChange: (enabled: boolean) => void }> = ({ enabled, onChange }) => {
    return (
        <button
            onClick={() => onChange(!enabled)}
            className={`relative inline-flex items-center h-6 rounded-full w-11 transition-colors ${enabled ? 'bg-sky-600' : 'bg-slate-300'}`}
            aria-pressed={enabled}
        >
            <span
                className={`inline-block w-4 h-4 transform bg-white rounded-full transition-transform ${enabled ? 'translate-x-6' : 'translate-x-1'}`}
            />
        </button>
    );
};

// Sub-component for each workflow card
const WorkflowCard: React.FC<{ workflow: Workflow; onToggle: (id: string, enabled: boolean) => void }> = ({ workflow, onToggle }) => {
    
    const getTriggerInfo = (type: WorkflowTriggerType): { icon: React.ReactElement; label: string } => {
        switch (type) {
            case 'new_order_b2b':
                return { icon: <PackageIcon className="w-6 h-6 text-sky-600" />, label: 'Yeni B2B Siparişi' };
            case 'low_stock':
                return { icon: <ExclamationTriangleIcon className="w-6 h-6 text-amber-600" />, label: 'Düşük Stok Seviyesi' };
            case 'new_bayi':
                return { icon: <UserGroupIcon className="w-6 h-6 text-emerald-600" />, label: 'Yeni Bayi Kaydı' };
            default:
                return { icon: <BoltIcon className="w-6 h-6 text-slate-500" />, label: 'Bilinmeyen Tetikleyici' };
        }
    };

    const getActionInfo = (type: WorkflowActionType): { icon: React.ReactElement; label: string } => {
        switch (type) {
            case 'send_slack':
                return { icon: <SlackIcon className="w-6 h-6 text-purple-600" />, label: 'Slack\'e Gönder' };
            case 'send_email':
                return { icon: <EnvelopeIcon className="w-6 h-6 text-blue-600" />, label: 'E-posta Gönder' };
            case 'create_task':
                return { icon: <ClipboardDocumentCheckIcon className="w-6 h-6 text-indigo-600" />, label: 'Görev Oluştur' };
            default:
                return { icon: <BoltIcon className="w-6 h-6 text-slate-500" />, label: 'Bilinmeyen Eylem' };
        }
    };

    const triggerInfo = getTriggerInfo(workflow.triggerType);
    const actionInfo = getActionInfo(workflow.actionType);

    return (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 flex flex-col gap-4 transition-all duration-300 hover:shadow-lg hover:border-sky-300">
            <div className="flex justify-between items-start">
                <h3 className="font-bold text-slate-800 text-lg">{workflow.name}</h3>
                <ToggleSwitch enabled={workflow.enabled} onChange={(enabled) => onToggle(workflow.id, enabled)} />
            </div>

            <div className="flex items-center justify-around bg-slate-50/70 p-4 rounded-lg border border-slate-200/80">
                <div className="flex flex-col items-center gap-2 text-center w-24">
                    {triggerInfo.icon}
                    <span className="text-xs font-semibold text-slate-600">{triggerInfo.label}</span>
                </div>
                <ArrowRightIcon className="w-8 h-8 text-slate-400 flex-shrink-0" />
                <div className="flex flex-col items-center gap-2 text-center w-24">
                    {actionInfo.icon}
                    <span className="text-xs font-semibold text-slate-600">{actionInfo.label}</span>
                </div>
            </div>

            <p className="text-sm text-slate-500 flex-grow">{workflow.description}</p>
            
            <div className="flex justify-between items-center border-t border-slate-100 pt-3">
                <p className="text-xs text-slate-500">
                    Son 30 günde <span className="font-semibold text-sky-600">{workflow.runCountLast30Days}</span> kez çalıştı.
                </p>
                <div className="flex gap-2">
                    <button className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-800 transition-colors" title="Düzenle">
                        <PencilIcon className="w-5 h-5"/>
                    </button>
                    <button className="p-2 rounded-lg text-slate-500 hover:bg-red-50 hover:text-red-600 transition-colors" title="Sil">
                        <TrashIcon className="w-5 h-5"/>
                    </button>
                </div>
            </div>
        </div>
    );
};


const Workflow: React.FC = () => {
    const [workflows, setWorkflows] = useState<Workflow[]>(mockWorkflows);
    
    const handleToggleWorkflow = (id: string, enabled: boolean) => {
        setWorkflows(prev => 
            prev.map(wf => wf.id === id ? { ...wf, enabled } : wf)
        );
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div></div>
                <button className="bg-sky-600 text-white font-semibold py-2.5 px-5 rounded-xl hover:bg-sky-700 transition-all duration-200 shadow-md hover:shadow-lg active:scale-95 flex items-center gap-2">
                    <BoltIcon className="w-5 h-5"/>
                    Yeni Workflow Oluştur
                </button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {workflows.map(wf => (
                    <WorkflowCard key={wf.id} workflow={wf} onToggle={handleToggleWorkflow} />
                ))}
            </div>
        </div>
    );
};

export default Workflow;