import React, { useState } from 'react';
import { X, Check } from 'lucide-react';
import { formatCurrency } from '../utils/helpers';

export default function ProductModal({ product, onClose, onAdd }) {
    const [notes, setNotes] = useState('');
    const [modifiers, setModifiers] = useState({
        cebolla: true,
        salsa: 'Roja', // Roja, Verde, Ninguna
        extraQueso: false
    });

    const handleAdd = () => {
        onAdd(product, { ...modifiers, notes });
        onClose();
    };

    if (!product) return null;

    return (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-end sm:items-center justify-center p-4 backdrop-blur-sm">
            <div className="bg-white w-full max-w-md rounded-3xl p-6 animate-in slide-in-from-bottom duration-300">
                <div className="flex justify-between items-start mb-6">
                    <div>
                        <h2 className="text-2xl font-black text-slate-800">{product.name}</h2>
                        <p className="text-red-700 font-bold text-lg">{formatCurrency(product.price)}</p>
                    </div>
                    <button onClick={onClose} className="bg-stone-100 p-2 rounded-full hover:bg-stone-200">
                        <X size={20} />
                    </button>
                </div>

                <div className="space-y-6 mb-8">
                    {/* Modifiers Example */}
                    <div>
                        <h3 className="font-bold text-slate-800 mb-2 text-sm uppercase">Personaliza</h3>
                        <div className="flex flex-wrap gap-2">
                            <button
                                onClick={() => setModifiers(p => ({ ...p, cebolla: !p.cebolla }))}
                                className={`px-4 py-2 rounded-xl text-sm font-bold border-2 transition-all ${modifiers.cebolla ? 'border-green-500 bg-green-50 text-green-700' : 'border-stone-200 text-stone-400'}`}
                            >
                                {modifiers.cebolla ? 'Con Cebolla' : 'Sin Cebolla'}
                            </button>

                            <button
                                onClick={() => setModifiers(p => ({ ...p, extraQueso: !p.extraQueso }))}
                                className={`px-4 py-2 rounded-xl text-sm font-bold border-2 transition-all ${modifiers.extraQueso ? 'border-orange-500 bg-orange-50 text-orange-700' : 'border-stone-200 text-stone-400'}`}
                            >
                                Queso Extra (+$10)
                            </button>
                        </div>
                    </div>

                    <div>
                        <h3 className="font-bold text-slate-800 mb-2 text-sm uppercase">Salsa</h3>
                        <div className="flex gap-2">
                            {['Roja', 'Verde', 'Ninguna'].map(s => (
                                <button
                                    key={s}
                                    onClick={() => setModifiers(p => ({ ...p, salsa: s }))}
                                    className={`flex-1 py-3 rounded-xl font-bold text-sm transition-all ${modifiers.salsa === s ? 'bg-red-800 text-white shadow-lg scale-105' : 'bg-stone-100 text-slate-500'}`}
                                >
                                    {s}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div>
                        <h3 className="font-bold text-slate-800 mb-2 text-sm uppercase">Notas especiales</h3>
                        <textarea
                            className="w-full bg-stone-50 border border-stone-200 rounded-xl p-3 text-sm font-medium outline-none focus:border-red-800"
                            rows="2"
                            placeholder="Ej. Muy doraditas..."
                            value={notes}
                            onChange={e => setNotes(e.target.value)}
                        />
                    </div>
                </div>

                <button onClick={handleAdd} className="w-full bg-slate-900 text-white font-black py-4 rounded-2xl text-lg hover:bg-slate-800 active:scale-95 transition-all">
                    AGREGAR AL PEDIDO
                </button>
            </div>
        </div>
    );
}
