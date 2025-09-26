import React, { useState } from 'react';
import type { Bayi } from '../../types';

interface B2BLoginProps {
    bayiler: Bayi[];
    onLogin: (bayi: Bayi) => void;
}

const B2BLogin: React.FC<B2BLoginProps> = ({ bayiler, onLogin }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setError('');

        const trimmedEmail = email.trim().toLowerCase();
        const trimmedPassword = password.trim();

        const foundBayi = bayiler.find(b => b.email.toLowerCase() === trimmedEmail);

        if (foundBayi && foundBayi.b2bPassword && foundBayi.b2bPassword === trimmedPassword) {
            onLogin(foundBayi);
        } else {
            setError('E-posta veya şifre hatalı.');
        }
    };

    const handleDemoLogin = () => {
        if (bayiler && bayiler.length > 0) {
            const demoUser = bayiler[0]; // Use the first dealer as the demo user
            onLogin(demoUser);
        } else {
            setError("Demo kullanıcı bilgileri yüklenemedi.");
        }
    };

    return (
        <div className="bg-slate-100 min-h-screen flex items-center justify-center p-4">
            <div className="w-full max-w-md">
                <div className="bg-white rounded-xl border border-slate-200 shadow-xl p-8">
                    <div className="text-center mb-8">
                         <div className="inline-block bg-blue-600 p-3 rounded-lg shadow-md mb-4">
                            <span className="font-bold text-white text-2xl">B2B</span>
                        </div>
                        <h1 className="text-2xl font-bold text-slate-800">Bayi Portalı Girişi</h1>
                        <p className="text-slate-500 mt-2">Sipariş vermek için lütfen giriş yapın.</p>
                    </div>
                    
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-1">E-posta Adresi</label>
                            <input
                                id="email"
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                                placeholder="ornek@bayi.com"
                                className="w-full bg-white border border-slate-300 rounded-md p-3 text-sm text-slate-700 focus:ring-sky-500 focus:border-sky-500 transition"
                            />
                        </div>
                         <div>
                            <label htmlFor="password" className="block text-sm font-medium text-slate-700 mb-1">Şifre</label>
                            <input
                                id="password"
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                                placeholder="••••••••"
                                className="w-full bg-white border border-slate-300 rounded-md p-3 text-sm text-slate-700 focus:ring-sky-500 focus:border-sky-500 transition"
                            />
                        </div>

                        {error && <p className="text-red-500 text-sm text-center">{error}</p>}

                        <div className="space-y-3 pt-2">
                            <button
                                type="submit"
                                className="w-full bg-sky-600 text-white font-semibold py-3 px-4 rounded-md hover:bg-sky-700 transition-all duration-150 shadow-md hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sky-500"
                            >
                                Giriş Yap
                            </button>
                             <button
                                type="button"
                                onClick={handleDemoLogin}
                                className="w-full bg-white border border-slate-300 text-slate-700 font-semibold py-3 px-4 rounded-md hover:bg-slate-50 transition-all duration-150"
                            >
                                Demo Girişi Yap
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default B2BLogin;