import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { LogOut, LayoutGrid, ShoppingCart, List, Calendar, Settings, Plus, Minus } from 'lucide-react';
import { formatCurrency } from '../utils/helpers';

export default function AdminDashboard({ alSalir }) {
    const { products, toggleProductStatus, orders, logout } = useApp();
    const [tab, setTab] = useState('pos'); // pos, orders, stock, events

    const handleLogout = () => {
        logout();
        alSalir();
    };

    return (
        <div className="flex h-screen bg-stone-100">
            {/* Sidebar */}
            <aside className="w-20 lg:w-64 bg-slate-900 text-white flex flex-col items-center lg:items-start p-4">
                <h1 className="text-xl font-black italic mb-8 hidden lg:block text-orange-400">VICKY <span className="text-xs ml-1 text-white opacity-50">ADMIN</span></h1>

                <nav className="flex-1 space-y-2 w-full">
                    <NavItem icon={<ShoppingCart />} label="Punto de Venta" active={tab === 'pos'} onClick={() => setTab('pos')} />
                    <NavItem icon={<List />} label="Historial Pedidos" active={tab === 'orders'} onClick={() => setTab('orders')} />
                    <NavItem icon={<LayoutGrid />} label="Inventario / Stock" active={tab === 'stock'} onClick={() => setTab('stock')} />
                    <NavItem icon={<Calendar />} label="Eventos" active={tab === 'events'} onClick={() => setTab('events')} />
                </nav>

                <button onClick={handleLogout} className="mt-auto flex items-center gap-3 text-slate-400 hover:text-white transition-colors w-full p-2 rounded-xl hover:bg-white/10">
                    <LogOut size={20} /> <span className="hidden lg:inline font-bold">Salir</span>
                </button>
            </aside>

            {/* Main Content */}
            <main className="flex-1 overflow-y-auto p-4 lg:p-8">
                {tab === 'pos' && <POSView products={products} />}
                {tab === 'orders' && <OrdersView orders={orders} />}
                {tab === 'stock' && <StockView products={products} onToggle={toggleProductStatus} />}
                {tab === 'events' && <div className="text-center text-slate-400 mt-20 text-xl font-bold">Módulo de Eventos - Próximamente (RF1.5)</div>}
            </main>
        </div>
    );
}

// --- SUB-COMPONENTS ---

function NavItem({ icon, label, active, onClick }) {
    return (
        <button
            onClick={onClick}
            className={`flex items-center gap-3 w-full p-3 rounded-xl transition-all ${active ? 'bg-red-600 text-white shadow-lg' : 'text-slate-400 hover:bg-white/10 hover:text-white'}`}
        >
            {icon} <span className="hidden lg:inline font-bold text-sm">{label}</span>
        </button>
    );
}

function POSView({ products }) {
    const [cart, setCart] = useState([]);
    const addToPos = (p) => setCart(prev => {
        const existing = prev.find(i => i.id === p.id);
        if (existing) return prev.map(i => i.id === p.id ? { ...i, qty: i.qty + 1 } : i);
        return [...prev, { ...p, qty: 1 }];
    });

    const total = cart.reduce((acc, i) => acc + (i.price * i.qty), 0);

    return (
        <div className="flex gap-6 h-full">
            <div className="flex-1 overflow-y-auto pr-2">
                <h2 className="text-2xl font-black text-slate-800 mb-6">Nuevo Pedido</h2>
                <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
                    {products.map(p => (
                        <button
                            key={p.id}
                            onClick={() => addToPos(p)}
                            disabled={!p.active}
                            className={`p-4 rounded-2xl border text-left transition-all ${!p.active ? 'opacity-50 bg-slate-100' : 'bg-white border-stone-200 hover:border-red-400 hover:shadow-md active:scale-95'}`}
                        >
                            <div className="font-bold text-slate-700 leading-tight">{p.name}</div>
                            <div className="text-red-600 font-extrabold mt-2">{formatCurrency(p.price)}</div>
                        </button>
                    ))}
                </div>
            </div>

            <div className="w-80 bg-white rounded-3xl shadow-sm border border-stone-100 p-6 flex flex-col">
                <h3 className="font-black text-slate-800 text-lg mb-4">Ticket Actual</h3>
                <div className="flex-1 overflow-y-auto space-y-3 mb-4">
                    {cart.length === 0 ? <p className="text-slate-400 text-center italic">Carrito vacío</p> :
                        cart.map((item, idx) => (
                            <div key={idx} className="flex justify-between items-center text-sm">
                                <div><span className="font-bold">{item.qty}x</span> {item.name}</div>
                                <div className="font-bold text-slate-600">{formatCurrency(item.price * item.qty)}</div>
                            </div>
                        ))
                    }
                </div>
                <div className="border-t pt-4">
                    <div className="flex justify-between items-center text-xl font-black text-slate-800 mb-4">
                        <span>Total</span>
                        <span>{formatCurrency(total)}</span>
                    </div>
                    <button className="w-full bg-green-600 text-white font-bold py-3 rounded-xl shadow-lg hover:bg-green-700">COBRAR (EFECTIVO)</button>
                </div>
            </div>
        </div>
    );
}

function StockView({ products, onToggle }) {
    return (
        <div>
            <h2 className="text-2xl font-black text-slate-800 mb-6">Gestión de Disponibilidad</h2>
            <div className="bg-white rounded-2xl shadow-sm border border-stone-100 overflow-hidden">
                {products.map(p => (
                    <div key={p.id} className="flex justify-between items-center p-4 border-b border-stone-100 last:border-0 hover:bg-stone-50">
                        <div className="flex items-center gap-4">
                            <div className={`w-3 h-3 rounded-full ${p.active ? 'bg-green-500' : 'bg-red-400'}`} />
                            <span className={`font-bold ${p.active ? 'text-slate-800' : 'text-slate-400 line-through'}`}>{p.name}</span>
                        </div>
                        <label className="relative inline-flex items-center cursor-pointer">
                            <input type="checkbox" className="sr-only peer" checked={p.active} onChange={() => onToggle(p.id)} />
                            <div className="w-11 h-6 bg-stone-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-600"></div>
                        </label>
                    </div>
                ))}
            </div>
        </div>
    );
}

function OrdersView({ orders }) {
    return (
        <div>
            <h2 className="text-2xl font-black text-slate-800 mb-6">Historial de Pedidos</h2>
            <div className="bg-white rounded-2xl p-6 text-center text-slate-400">
                <p>Los pedidos se mostrarán aquí.</p>
            </div>
        </div>
    );
}

