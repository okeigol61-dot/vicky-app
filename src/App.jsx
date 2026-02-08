import React, { useState, useEffect } from 'react';
import { supabase } from './supabaseClient';
import MenuCliente from './components/MenuCliente';
import AdminDashboard from './components/AdminDashboard';
import Login from './components/Login';

export default function App() {
  const [session, setSession] = useState(null);
  const [vista, setVista] = useState('cliente');

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => setSession(session));
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_e, session) => setSession(session));
    return () => subscription.unsubscribe();
  }, []);

  return (
    <div className="min-h-screen">
      {vista === 'cliente' ? (
        <MenuCliente irAdmin={() => setVista('admin')} />
      ) : (
        !session ? <Login alVolver={() => setVista('cliente')} onLoginSuccess={setSession} /> : <AdminDashboard alSalir={() => { setVista('cliente'); setSession(null); }} />
      )}
    </div>
  );
}
