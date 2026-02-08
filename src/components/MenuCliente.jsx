import React, { useState, useMemo, useEffect } from 'react';
import { ShoppingBasket, ChevronDown, ChevronUp, Trash2, MapPin, Truck, AlertCircle, Clock } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { isProductAvailableToday, formatCurrency, DAYS } from '../utils/helpers';
import ProductModal from './ProductModal';

export default function MenuCliente({ irAdmin }) {
    const { products, cart, addToCart, removeFromCart } = useApp();

    // States
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [isCartOpen, setIsCartOpen] = useState(false);
    const [customerName, setCustomerName] = useState('');
    const [isInfonavit, setIsInfonavit] = useState(false);

    // Day Detection Logic
    // Default to browser day.
    const [currentDay, setCurrentDay] = useState(new Date().getDay());
    const isDev = import.meta.env.DEV;

    // Check if open (Closed Mon-Wed: 1, 2, 3)
    const isClosed = [1, 2, 3].includes(currentDay);

    // Filter Logic (RF1.1 & RF1.2)
    const menuFiltered = useMemo(() => {
        if (isClosed) return [];
        return products.filter(p =>
            p.active && // RF1.2 Availability
            isProductAvailableToday(p, currentDay) // RF1.1 Dynamic Menu
        );
    }, [products, currentDay, isClosed]);

    // Group by Category
    const menuGrouped = useMemo(() => {
        const groups = {};
        menuFiltered.forEach(p => {
            if (!groups[p.category]) groups[p.category] = [];
            groups[p.category].push(p);
        });
        return groups;
    }, [menuFiltered]);

    // Totals (RF1.4) - Updated Extra Cheese to $5
    const cartTotal = cart.reduce((acc, item) => acc + item.price + (item.modifiers?.extraQueso ? 5 : 0), 0);
    const deliveryFee = isInfonavit ? 10 : 0;
    const finalTotal = cartTotal + deliveryFee;

    // Checkout Handler
    const handleWhatsapp = () => {
        if (!customerName) return alert("Por favor escribe tu nombre");

        // Construct Message
        let msg = `*NUEVO PEDIDO VICKY* %0A`;
        msg += `Cliente: ${customerName} %0A`;
        msg += `Tipo: ${isInfonavit ? 'Domicilio (Infonavit)' : 'Recoger / Otro'} %0A`;
        msg += `--------------------------- %0A`;

        cart.forEach(item => {
            msg += `- 1 ${item.name} (${formatCurrency(item.price)}) %0A`;
            if (item.modifiers) {
                if (!item.modifiers.cebolla) msg += `  _Sin cebolla_ %0A`;
                if (item.modifiers.extraQueso) msg += `  _Extra Queso (+5)_ %0A`;
                if (item.modifiers.salsa) msg += `  _Salsa: ${item.modifiers.salsa}_ %0A`;
                if (item.modifiers.notes) msg += `  _Nota: ${item.modifiers.notes}_ %0A`;
            }
        });

        msg += `--------------------------- %0A`;
        if (isInfonavit) msg += `Envío: $10.00 %0A`;
        msg += `*TOTAL FINAL: ${formatCurrency(finalTotal)}*`;

        window.open(`https://wa.me/522445933519?text=${msg}`, '_blank');
    };

    if (isClosed && !isDev) {
        return (
            <div className="min-h-screen bg-stone-50 flex flex-col items-center justify-center p-8 text-center">
                <div className="bg-white p-8 rounded-3xl shadow-xl max-w-sm w-full border border-stone-100">
                    <Clock size={64} className="text-slate-300 mx-auto mb-6" />
                    <h1 className="text-2xl font-black text-slate-800 mb-2">¡Ups! Estamos Cerrados</h1>
                    <p className="text-slate-500 mb-6 font-medium">
                        Nuestro servicio está disponible de <strong className="text-slate-700">Jueves a Domingo</strong>.
                    </p>
                    <div className="bg-stone-50 p-4 rounded-xl text-sm text-slate-600 mb-6 text-left space-y-2">
                        <div className="flex justify-between"><span>Jueves - Viernes:</span> <span className="font-bold">Antojitos</span></div>
                        <div className="flex justify-between"><span>Sábado - Domingo:</span> <span className="font-bold">Tacos Placeros</span></div>
                    </div>
                    <button onClick={irAdmin} className="text-slate-300 text-xs font-bold uppercase hover:text-slate-500">Acceso Admin</button>
                </div>
            </div>
        );
    }

    return (
        <div className="max-w-md mx-auto min-h-screen bg-stone-50 pb-32">
            {/* Header */}
            <div className="relative h-48 rounded-b-[3rem] overflow-hidden shadow-xl bg-slate-900">
                <img src="/tacos.jpeg" className="w-full h-full object-cover opacity-60" />
                <div className="absolute inset-0 flex flex-col justify-center items-center text-white">
                    <h1 className="text-6xl font-black italic">VICKY</h1>
                    <p className="font-bold uppercase text-[10px] tracking-widest text-orange-300">
                        {currentDay >= 4 && currentDay <= 5 ? 'Antojitos Jueves y Viernes' : 'Tacos Placeros Sábado y Domingo'}
                    </p>
                </div>
            </div>

            {/* Simulator Toggle (Only in Dev) */}
            {isDev && (
                <div className="flex justify-center -mt-4 relative z-10">
                    <select
                        value={currentDay}
                        onChange={(e) => setCurrentDay(parseInt(e.target.value))}
                        className="bg-yellow-100 px-4 py-2 rounded-full shadow-lg text-xs font-bold text-yellow-800 border border-yellow-200 outline-none"
                    >
                        {DAYS.map((d, i) => <option key={i} value={i}>DEV MODE: {d}</option>)}
                    </select>
                </div>
            )}

            {/* Menu Grid */}
            <div className="p-4 space-y-8 mt-4">
                {isClosed ? (
                    <div className="text-center py-12 text-slate-400">
                        <Clock className="mx-auto mb-2" />
                        <p className="font-bold">Estamos Cerrados (Simulación)</p>
                        <p className="text-xs">Usa el selector arriba para cambiar el día.</p>
                    </div>
                ) : Object.entries(menuGrouped).length === 0 ? (
                    <div className="text-center py-12 text-slate-400">
                        <AlertCircle className="mx-auto mb-2" />
                        <p>Hoy no hay servicio de esta categoría.</p>
                    </div>
                ) : (
                    Object.entries(menuGrouped).map(([cat, items]) => (
                        <section key={cat}>
                            <h2 className="text-xl font-black text-red-800 mb-4 border-b-2 border-red-100 uppercase">{cat}</h2>
                            <div className="grid gap-3">
                                {items.map((item) => (
                                    <button
                                        key={item.id}
                                        onClick={() => setSelectedProduct(item)} // Open Modal
                                        className="flex justify-between items-center bg-white p-4 rounded-2xl shadow-sm border border-stone-100 active:scale-95 transition-all text-left w-full"
                                    >
                                        <span className="font-bold text-slate-700 text-sm">{item.name}</span>
                                        <span className="bg-red-50 text-red-700 font-black px-3 py-1 rounded-full text-xs">{formatCurrency(item.price)}</span>
                                    </button>
                                ))}
                            </div>
                        </section>
                    ))
                )}
            </div>

            {/* Modal */}
            {selectedProduct && (
                <ProductModal
                    product={selectedProduct}
                    onClose={() => setSelectedProduct(null)}
                    onAdd={addToCart}
                />
            )}

            {/* Cart Drawer */}
            {cart.length > 0 && (
                <div className={`fixed bottom-0 left-0 right-0 bg-white shadow-[0_-10px_40px_rgba(0,0,0,0.1)] transition-all duration-300 z-50 rounded-t-[2.5rem] border-t-4 border-red-800 max-w-md mx-auto ${isCartOpen ? 'h-[75vh]' : 'h-24'}`}>

                    {/* Cart Header */}
                    <div className="flex justify-between items-center p-6 cursor-pointer" onClick={() => setIsCartOpen(!isCartOpen)}>
                        <div className="flex items-center gap-3 font-black text-slate-800 text-sm">
                            <span className="bg-red-800 text-white px-3 py-1 rounded-xl shadow-md">{cart.length}</span>
                            <span>TU PEDIDO</span>
                        </div>
                        <div className="flex items-center gap-4">
                            <span className="text-xl font-black text-slate-800">{formatCurrency(finalTotal)}</span>
                            {isCartOpen ? <ChevronDown /> : <ChevronUp />}
                        </div>
                    </div>

                    {/* Cart Content */}
                    {isCartOpen && (
                        <div className="px-6 pb-6 flex flex-col h-[calc(75vh-90px)]">
                            <div className="flex-1 overflow-y-auto mb-4 space-y-3">
                                {cart.map((item) => (
                                    <div key={item.cartId} className="flex justify-between items-start bg-stone-50 p-4 rounded-xl border border-stone-100">
                                        <div>
                                            <span className="text-sm font-bold text-slate-800 block">{item.name}</span>
                                            <p className="text-xs text-slate-500 mt-1">
                                                {[
                                                    item.modifiers?.cebolla === false && 'Sin cebolla',
                                                    item.modifiers?.salsa !== 'Ninguna' && `Salsa ${item.modifiers?.salsa}`,
                                                    item.modifiers?.extraQueso && 'Extra Queso'
                                                ].filter(Boolean).join(', ')}
                                            </p>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <span className="font-bold text-sm text-slate-600">{formatCurrency(item.price + (item.modifiers?.extraQueso ? 5 : 0))}</span>
                                            <button onClick={() => removeFromCart(item.cartId)} className="text-red-400 p-1 hover:bg-red-50 rounded"><Trash2 size={16} /></button>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Checkout Options */}
                            <div className="bg-stone-50 p-4 rounded-2xl mb-4 space-y-3">
                                <div className="flex items-center gap-3">
                                    <input type="text" placeholder="¿Tu nombre?" className="flex-1 p-3 bg-white rounded-xl font-bold text-sm outline-none border border-stone-200 focus:border-red-500" onChange={(e) => setCustomerName(e.target.value)} />
                                </div>

                                <label className="flex items-center gap-3 p-3 bg-white rounded-xl border border-stone-200 cursor-pointer">
                                    <input type="checkbox" checked={isInfonavit} onChange={(e) => setIsInfonavit(e.target.checked)} className="w-5 h-5 accent-red-600" />
                                    <div className="flex-1">
                                        <span className="block font-bold text-sm text-slate-700">Entrega en Infonavit</span>
                                        <span className="text-xs text-slate-400">Costo de envío +$10.00</span>
                                    </div>
                                    <Truck size={20} className={isInfonavit ? 'text-red-600' : 'text-slate-300'} />
                                </label>
                            </div>

                            <button onClick={handleWhatsapp} className="w-full bg-green-600 text-white font-black py-4 rounded-2xl shadow-lg active:scale-95 transition-all flex items-center justify-center gap-2">
                                ENVIAR PEDIDO <span className="text-green-200 bg-green-700/50 px-2 py-0.5 rounded text-xs">{formatCurrency(finalTotal)}</span>
                            </button>
                        </div>
                    )}
                </div>
            )}

            {/* Admin Button */}
            <button onClick={irAdmin} className="fixed top-4 right-4 bg-white/10 backdrop-blur-md p-2 rounded-full text-white/70 hover:text-white hover:bg-white/20 transition-all border border-white/10">
                <div className="w-6 h-6 flex items-center justify-center font-bold text-[10px]">ADM</div>
            </button>
        </div>
    );
}
