'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Plus, Minus, Trash2 } from 'lucide-react';
import { MENU_ITEMS, MenuItem } from '@/lib/data';
import { cn } from '@/lib/utils';

type OrderItem = {
    menuId: string;
    quantity: number;
};

export default function OrderPage() {
    const [name, setName] = useState('');
    const [notes, setNotes] = useState('');
    const [cart, setCart] = useState<OrderItem[]>([]);

    const addToCart = (menuId: string) => {
        setCart((prev) => {
            const existing = prev.find((item) => item.menuId === menuId);
            if (existing) {
                return prev.map((item) =>
                    item.menuId === menuId ? { ...item, quantity: item.quantity + 1 } : item
                );
            }
            return [...prev, { menuId, quantity: 1 }];
        });
    };

    const removeFromCart = (menuId: string) => {
        setCart((prev) => prev.filter((item) => item.menuId !== menuId));
    };

    const updateQuantity = (menuId: string, delta: number) => {
        setCart((prev) => {
            return prev.map((item) => {
                if (item.menuId === menuId) {
                    const newQty = item.quantity + delta;
                    return newQty > 0 ? { ...item, quantity: newQty } : item;
                }
                return item;
            });
        });
    };

    const calculateTotal = () => {
        return cart.reduce((total, item) => {
            const menuItem = MENU_ITEMS.find((m) => m.id === item.menuId);
            return total + (menuItem?.price || 0) * item.quantity;
        }, 0);
    };

    const handleOrder = (e: React.FormEvent) => {
        e.preventDefault();
        if (!name || cart.length === 0) return;

        const message = `Halo Toko Kopi Rindu, saya ingin pesan:
${cart.map((item) => {
            const menu = MENU_ITEMS.find((m) => m.id === item.menuId);
            return `- ${menu?.name} (x${item.quantity})`;
        }).join('\n')}

Catatan: ${notes ? notes : '-'}
Atas nama: ${name}

Total: Rp ${calculateTotal().toLocaleString('id-ID')}`;

        const encodedMessage = encodeURIComponent(message);
        window.open(`https://wa.me/6281232854376?text=${encodedMessage}`, '_blank');
    };

    return (
        <div className="min-h-screen bg-coffee-cream py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
                <div className="text-center mb-12">
                    <h1 className="font-serif text-4xl font-bold text-coffee-black mb-4">Pemesanan</h1>
                    <p className="text-gray-600">Isi form di bawah ini dan pesananmu akan langsung terkirim ke WhatsApp kami.</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Menu Selection */}
                    <div className="bg-white p-6 rounded-2xl shadow-lg h-fit">
                        <h2 className="font-serif text-xl font-bold mb-4 text-coffee-brown">Pilih Menu</h2>
                        <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2 custom-scrollbar">
                            {MENU_ITEMS.map((item) => (
                                <div key={item.id} className="flex justify-between items-center p-3 border-b border-gray-100 pb-3">
                                    <div>
                                        <h3 className="font-medium text-coffee-black">{item.name}</h3>
                                        <p className="text-sm text-gray-500">Rp {item.price.toLocaleString('id-ID')}</p>
                                    </div>
                                    <button
                                        onClick={() => addToCart(item.id)}
                                        className="p-2 bg-coffee-brown text-coffee-cream rounded-full hover:bg-coffee-gold transition-colors"
                                    >
                                        <Plus className="w-4 h-4" />
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Order Summary & Form */}
                    <div className="bg-white p-6 rounded-2xl shadow-lg h-fit">
                        <h2 className="font-serif text-xl font-bold mb-4 text-coffee-brown">Keranjang Pesanan</h2>

                        {cart.length === 0 ? (
                            <p className="text-gray-400 italic mb-6">Belum ada menu yang dipilih.</p>
                        ) : (
                            <div className="space-y-4 mb-6">
                                {cart.map((item) => {
                                    const menu = MENU_ITEMS.find((m) => m.id === item.menuId);
                                    if (!menu) return null;
                                    return (
                                        <div key={item.menuId} className="flex justify-between items-center bg-coffee-cream/20 p-3 rounded-lg">
                                            <div className="flex-1">
                                                <h4 className="font-semibold text-sm">{menu.name}</h4>
                                                <p className="text-xs text-gray-500">Rp {(menu.price * item.quantity).toLocaleString('id-ID')}</p>
                                            </div>
                                            <div className="flex items-center gap-3">
                                                <div className="flex items-center gap-2 bg-white rounded-lg px-2 py-1 shadow-sm">
                                                    <button onClick={() => updateQuantity(item.menuId, -1)} className="text-gray-500 hover:text-coffee-brown">
                                                        <Minus className="w-3 h-3" />
                                                    </button>
                                                    <span className="text-sm font-medium w-4 text-center">{item.quantity}</span>
                                                    <button onClick={() => updateQuantity(item.menuId, 1)} className="text-gray-500 hover:text-coffee-brown">
                                                        <Plus className="w-3 h-3" />
                                                    </button>
                                                </div>
                                                <button onClick={() => removeFromCart(item.menuId)} className="text-red-400 hover:text-red-600">
                                                    <Trash2 className="w-4 h-4" />
                                                </button>
                                            </div>
                                        </div>
                                    );
                                })}
                                <div className="border-t pt-4 flex justify-between font-bold text-coffee-brown text-lg">
                                    <span>Total</span>
                                    <span>Rp {calculateTotal().toLocaleString('id-ID')}</span>
                                </div>
                            </div>
                        )}

                        <form onSubmit={handleOrder} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Nama Pemesan</label>
                                <input
                                    type="text"
                                    required
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-coffee-brown focus:border-transparent outline-none"
                                    placeholder="Nama Anda"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Catatan Tambahan (Opsional)</label>
                                <textarea
                                    value={notes}
                                    onChange={(e) => setNotes(e.target.value)}
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-coffee-brown focus:border-transparent outline-none h-24 resize-none"
                                    placeholder="Contoh: Kurangi gula, banyakin es..."
                                />
                            </div>
                            <button
                                type="submit"
                                disabled={cart.length === 0 || !name}
                                className="w-full py-3 bg-green-600 text-white font-bold rounded-lg hover:bg-green-700 transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                <Send className="w-5 h-5" />
                                Kirim Pesanan ke WhatsApp
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}
