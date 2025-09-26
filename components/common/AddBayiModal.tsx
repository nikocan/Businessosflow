import React, { useState } from 'react';
import { Bayi } from '../../types';

interface AddBayiModalProps {
    onClose: () => void;
    onAddBayi: (bayi: Omit<Bayi, 'id'>) => void;
}

const AddBayiModal: React.FC<AddBayiModalProps> = ({ onClose, onAddBayi }) => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [bayiTipi, setBayiTipi] = useState<Bayi['bayiTipi']>('Eczane');
    const [vergiNo, setVergiNo] = useState('');
    const [krediLimiti, setKrediLimiti] = useState(0);
    const [contactPerson, setContactPerson] = useState('');
    const [adres, setAdres] = useState({ line1: '', city: '', district: '' });
    
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!name || !email || !contactPerson) return;
        
        onAddBayi({
            name,
            email,
            phone,
            bayiTipi,
            vergiNo,
            bakiye: 0,
            krediLimiti,
            adres,
            contactPerson
        });
    };

    const isFormValid = name && email && contactPerson && krediLimiti > 0;

    return (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4 animate-fade-in">
            <div className="bg-white rounded-xl border border-slate-200 w-full max-w-2xl shadow-2xl">
                <div className="p-4 border-b border-slate-200 flex justify-between items-center">
                    <h2 className="text-xl font-bold">Yeni Bayi Ekle</h2>
                    <button onClick={onClose} className="text-slate-400 hover:text-slate-800 text-2xl">&times;</button>
                </div>
                <form onSubmit={handleSubmit}>
                    <div className="p-6 space-y-4 max-h-[70vh] overflow-y-auto">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <InputField label="Bayi Adı" value={name} onChange={setName} required />
                            <SelectField label="Bayi Tipi" value={bayiTipi} onChange={setBayiTipi} options={['Eczane', 'Ecza Deposu', 'Sağlık Kuruluşu', 'Diğer']} />
                            <InputField label="Yetkili Kişi" value={contactPerson} onChange={setContactPerson} required />
                            <InputField label="Vergi Numarası" value={vergiNo} onChange={setVergiNo} />
                            <InputField label="E-posta" type="email" value={email} onChange={setEmail} required />
                            <InputField label="Telefon" type="tel" value={phone} onChange={setPhone} />
                            <InputField label="Kredi Limiti (₺)" type="number" value={String(krediLimiti)} onChange={(val) => setKrediLimiti(Number(val))} required />
                        </div>
                         <div>
                            <InputField label="Adres" value={adres.line1} onChange={(val) => setAdres(a => ({...a, line1: val}))} />
                             <div className="grid grid-cols-2 gap-4 mt-2">
                                <InputField label="Şehir" value={adres.city} onChange={(val) => setAdres(a => ({...a, city: val}))} />
                                <InputField label="İlçe" value={adres.district} onChange={(val) => setAdres(a => ({...a, district: val}))} />
                            </div>
                        </div>
                    </div>
                    <div className="p-4 bg-slate-50 border-t border-slate-200 flex justify-end space-x-3">
                        <button type="button" onClick={onClose} className="bg-white border border-slate-300 text-slate-700 font-semibold py-2 px-4 rounded-md hover:bg-slate-50">İptal</button>
                        <button type="submit" disabled={!isFormValid} className="bg-sky-600 text-white font-semibold py-2 px-4 rounded-md hover:bg-sky-700 disabled:bg-sky-400 disabled:cursor-not-allowed transition-colors duration-150">
                            Bayiyi Kaydet
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

const InputField = ({ label, value, onChange, type = "text", required = false }: { label: string, value: string, onChange: (val: string) => void, type?: string, required?: boolean }) => (
    <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">{label}{required && <span className="text-red-500">*</span>}</label>
        <input
            type={type}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            required={required}
            className="w-full bg-white border border-slate-300 rounded-md p-2 text-sm text-slate-700 focus:ring-sky-500 focus:border-sky-500"
        />
    </div>
);

const SelectField = ({ label, value, onChange, options }: { label: string, value: string, onChange: (val: any) => void, options: string[] }) => (
     <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">{label}</label>
        <select value={value} onChange={(e) => onChange(e.target.value)} className="w-full bg-white border border-slate-300 rounded-md p-2 text-sm text-slate-700 focus:ring-sky-500 focus:border-sky-500">
            {options.map(opt => <option key={opt} value={opt}>{opt}</option>)}
        </select>
    </div>
);

export default AddBayiModal;