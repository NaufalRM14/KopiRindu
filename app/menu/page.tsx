'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MENU_ITEMS, MenuItem } from '@/lib/data';
import { cn } from '@/lib/utils';
import Image from 'next/image';

const categories = ['Semua', 'Kopi', 'Non-Kopi', 'Makanan'];

export default function MenuPage() {
    const [activeCategory, setActiveCategory] = useState('Semua');

    const filteredItems = activeCategory === 'Semua'
        ? MENU_ITEMS
        : MENU_ITEMS.filter((item) => item.category === activeCategory);

    return (
        <div className="min-h-screen bg-coffee-cream py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-12"
                >
                    <h1 className="font-serif text-4xl md:text-5xl font-bold text-coffee-brown mb-4">
                        Menu Kami
                    </h1>
                    <p className="text-gray-600 max-w-2xl mx-auto">
                        Temukan cita rasa favoritmu dari pilihan kopi terbaik dan kudapan lezat kami.
                    </p>
                </motion.div>

                {/* Category Filter */}
                <div className="flex flex-wrap justify-center gap-4 mb-12">
                    {categories.map((category) => (
                        <button
                            key={category}
                            onClick={() => setActiveCategory(category)}
                            className={cn(
                                "px-6 py-2 rounded-full text-sm font-semibold transition-all duration-300",
                                activeCategory === category
                                    ? "bg-coffee-brown text-coffee-gold shadow-lg transform scale-105"
                                    : "bg-white text-gray-600 hover:bg-gray-100"
                            )}
                        >
                            {category}
                        </button>
                    ))}
                </div>

                {/* Menu Grid */}
                <motion.div
                    layout
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                >
                    <AnimatePresence>
                        {filteredItems.map((item) => (
                            <motion.div
                                key={item.id}
                                layout
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ duration: 0.3 }}
                                className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300 group"
                            >
                                <div className="relative h-64 overflow-hidden">
                                    <div className="absolute inset-0 bg-gray-200 animate-pulse" />
                                    <img
                                        src={item.image}
                                        alt={item.name}
                                        className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                                    />
                                    <div className="absolute top-4 right-4 bg-coffee-gold text-coffee-brown font-bold px-3 py-1 rounded-full text-sm">
                                        {item.category}
                                    </div>
                                </div>
                                <div className="p-6">
                                    <div className="flex justify-between items-start mb-2">
                                        <h3 className="font-serif text-xl font-bold text-coffee-black">
                                            {item.name}
                                        </h3>
                                        <span className="font-semibold text-coffee-brown">
                                            Rp {item.price.toLocaleString('id-ID')}
                                        </span>
                                    </div>
                                    <p className="text-gray-600 text-sm leading-relaxed mb-4">
                                        {item.description}
                                    </p>
                                    <button className="w-full py-2 border border-coffee-brown text-coffee-brown rounded-lg hover:bg-coffee-brown hover:text-coffee-cream transition-colors duration-300 font-medium">
                                        Tambah Pesanan
                                    </button>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>
            </div>
        </div>
    );
}
