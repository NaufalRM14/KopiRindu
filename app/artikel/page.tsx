'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ARTICLES } from '@/lib/data';
import { Calendar, ArrowRight } from 'lucide-react';

export default function BlogPage() {
    return (
        <div className="min-h-screen bg-coffee-cream py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16">
                    <h1 className="font-serif text-4xl md:text-5xl font-bold text-coffee-brown mb-4">
                        Cerita & Inspirasi
                    </h1>
                    <p className="text-gray-600 max-w-2xl mx-auto">
                        Tulisan tentang kopi, kehidupan, dan hal-hal manis di antaranya.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                    {ARTICLES.map((article, index) => (
                        <motion.article
                            key={article.slug}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group flex flex-col h-full"
                        >
                            <div className="relative h-56 overflow-hidden">
                                <img
                                    src={article.thumbnail}
                                    alt={article.title}
                                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                            </div>

                            <div className="p-8 flex flex-col flex-grow">
                                <div className="flex items-center gap-2 text-sm text-coffee-gold mb-3 font-medium">
                                    <Calendar className="w-4 h-4" />
                                    <time>{article.date}</time>
                                </div>

                                <h2 className="font-serif text-2xl font-bold text-coffee-black mb-3 leading-tight group-hover:text-coffee-brown transition-colors">
                                    {article.title}
                                </h2>

                                <p className="text-gray-600 mb-6 line-clamp-3 text-sm leading-relaxed flex-grow">
                                    {article.summary}
                                </p>

                                <Link
                                    href={`/artikel/${article.slug}`}
                                    className="inline-flex items-center gap-2 text-coffee-brown font-bold uppercase tracking-wider text-sm hover:text-coffee-gold transition-colors mt-auto group/link"
                                >
                                    Baca Selengkapnya
                                    <ArrowRight className="w-4 h-4 transform group-hover/link:translate-x-1 transition-transform" />
                                </Link>
                            </div>
                        </motion.article>
                    ))}
                </div>
            </div>
        </div>
    );
}
