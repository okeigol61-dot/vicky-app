import React, { useState } from 'react';
import { supabase } from '../supabaseClient';
import { ArrowLeft } from 'lucide-react';

export default function Login({ alVolver, onLoginSuccess }) {
    const [loading, setLoading] = useState(false);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleLogin = async (e) => {
        e.preventDefault();
        setLoading(true);
        // SEGURIDAD: Solo permitir login local en Desarrollo
        if (import.meta.env.DEV && email === 'alex@vicky.com' && password === 'Mama1720.') {
            console.warn("⚠️ Usando credenciales de desarrollo/local");
            onLoginSuccess({ user: { email } });
            setLoading(false);
            return;
        }

        const { data, error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) {
            alert(error.message);
        } else if (data.session) {
            onLoginSuccess(data.session);
        }
        setLoading(false);
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-stone-50 p-4">
            <div className="bg-white p-8 rounded-3xl shadow-xl w-full max-w-sm border border-stone-100">
                <button onClick={alVolver} className="mb-6 flex items-center text-slate-400 hover:text-slate-600 font-bold transition-colors">
                    <ArrowLeft size={20} className="mr-2" /> Volver al Menú
                </button>

                <h1 className="text-2xl font-black text-slate-800 mb-2">Acceso Admin</h1>
                <p className="text-slate-500 text-sm mb-6">Ingresa tus credenciales para gestionar pedidos.</p>

                <form onSubmit={handleLogin} className="space-y-4">
                    <div>
                        <label className="block text-xs font-bold text-slate-600 uppercase mb-1">Correo</label>
                        <input
                            className="w-full bg-stone-50 border border-stone-200 rounded-xl p-3 font-medium outline-none focus:border-red-800 transition-colors"
                            type="email"
                            placeholder="admin@vicky.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-xs font-bold text-slate-600 uppercase mb-1">Contraseña</label>
                        <input
                            className="w-full bg-stone-50 border border-stone-200 rounded-xl p-3 font-medium outline-none focus:border-red-800 transition-colors"
                            type="password"
                            placeholder="••••••••"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>
                    <button
                        className="w-full bg-slate-900 text-white font-bold py-3 rounded-xl hover:bg-slate-800 active:scale-95 transition-all mt-4 disabled:opacity-50"
                        disabled={loading}
                    >
                        {loading ? 'Entrando...' : 'Entrar'}
                    </button>
                </form>
            </div>
        </div>
    );
}
