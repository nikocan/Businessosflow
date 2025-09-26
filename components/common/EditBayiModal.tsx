import React, { useState, useEffect } from 'react';
import { Bayi } from '../../types';

interface EditBayiModalProps {
    bayi: Bayi;
    onClose: () => void;
    onUpdateBayi: (bayi: Bayi) => void;
}

const EditBayiModal: React.FC<EditBayiModalProps> = ({ bayi, onClose, onUpdateBayi }) => {
    const [formData, setFormData] = useState<Bayi>(bayi);

    useEffect(() => {
        setFormData(bayi);
    }, [bayi]);

    const handleChange = (field: keyof Bayi, value: any) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    const handleAddressChange = (field: keyof Bayi['adres'], value: string) => {
        setFormData(prev => ({
            ...prev,
            adres: { ...prev.adres, [field]: value }
        }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onUpdateBayi(formData);
    };

    const isFormValid = formData.name && formData.email && formData.contactPerson && formData.krediLimiti > 0;

    return (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4 animate-fade-in">
            <div className="bg-white rounded-xl border border-slate-200 w-full max-w-2xl shadow-2xl">
                <div className="p-4 border-b border-slate-200 flex justify-between items-center">
                    <h2 className="text-xl font-bold">Bayi Bilgilerini Düzenle</h2>
                    <button onClick={onClose} className="text-slate-400 hover:text-slate-800 text-2xl">&times;</button>
                </div>
                <form onSubmit={handleSubmit}>
                    <div className="p-6 space-y-4 max-h-[70vh] overflow-y-auto">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <InputField label="Bayi Adı" value={formData.name} onChange={(val) => handleChange('name', val)} required />
                            <SelectField label="Bayi Tipi" value={formData.bayiTipi} onChange={(val) => handleChange('bayiTipi', val)} options={['Eczane', 'Ecza Deposu', 'Sağlık Kuruluşu', 'Diğer']} />
                            <InputField label="Yetkili Kişi" value={formData.contactPerson} onChange={(val) => handleChange('contactPerson', val)} required />
                            <InputField label="Vergi Numarası" value={formData.vergiNo} onChange={(val) => handleChange('vergiNo', val)} />
                            <InputField label="E-posta" type="email" value={formData.email} onChange={(val) => handleChange('email', val)} required />
                            <InputField label="Telefon" type="tel" value={formData.phone} onChange={(val) => handleChange('phone', val)} />
                            <InputField label="Kredi Limiti (₺)" type="number" value={String(formData.krediLimiti)} onChange={(val) => handleChange('krediLimiti', Number(val))} required />
                        </div>
                         <div>
                            <InputField label="Adres" value={formData.adres.line1} onChange={(val) => handleAddressChange('line1', val)} />
                             <div className="grid grid-cols-2 gap-4 mt-2">
                                <InputField label="Şehir" value={formData.adres.city} onChange={(val) => handleAddressChange('city', val)} />
                                <InputField label="İlçe" value={formData.adres.district} onChange={(val) => handleAddressChange('district', val)} />
                            </div>
                        </div>
                    </div>
                    <div className="p-4 bg-slate-50 border-t border-slate-200 flex justify-end space-x-3">
                        <button type="button" onClick={onClose} className="bg-white border border-slate-300 text-slate-700 font-semibold py-2 px-4 rounded-md hover:bg-slate-50">İptal</button>
                        <button type="submit" disabled={!isFormValid} className="bg-sky-600 text-white font-semibold py-2 px-4 rounded-md hover:bg-sky-700 disabled:bg-sky-400 disabled:cursor-not-allowed transition-colors duration-150">
                            Değişiklikleri Kaydet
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

export default EditBayiModal;
