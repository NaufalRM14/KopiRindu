'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Coffee } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center justify-center overflow-hidden bg-coffee-brown text-coffee-cream">
        {/* Background Pattern/Gradient (Fallback for Image) */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-coffee-brown via-[#2a1a15] to-black opacity-90 z-0" />
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1497935586351-b67a49e012bf?q=80&w=2071&auto=format&fit=crop')] bg-cover bg-center opacity-40 z-0 mix-blend-overlay" />

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="font-serif text-5xl md:text-7xl font-bold leading-tight mb-4 text-coffee-cream">
              Nikmati Seduhan <br />
              <span className="text-coffee-gold italic">Rindu</span> Setiap Hari
            </h1>
            <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto font-light tracking-wide">
              Rasakan kehangatan dalam setiap cangkir. Kopi pilihan dengan suasana yang menenangkan jiwa.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <Link
              href="/menu"
              className="px-8 py-4 bg-coffee-gold text-coffee-brown text-lg font-semibold rounded-full hover:bg-yellow-600 transition-all transform hover:scale-105 shadow-lg flex items-center gap-2"
            >
              <Coffee className="w-5 h-5" />
              Lihat Menu
            </Link>
            <Link
              href="/order"
              className="px-8 py-4 bg-transparent border-2 border-coffee-cream text-coffee-cream text-lg font-semibold rounded-full hover:bg-coffee-cream hover:text-coffee-brown transition-all transform hover:scale-105 flex items-center gap-2 group"
            >
              Pesan Sekarang
              <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Intro Section */}
      <section className="py-20 bg-coffee-cream text-coffee-brown">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative h-96 rounded-2xl overflow-hidden shadow-2xl"
            >
              {/* Fallback Image */}
              <div className="absolute inset-0 bg-coffee-brown/20" />
              <img
                src="https://images.unsplash.com/photo-1447933601403-0c6688de566e?q=80&w=1961&auto=format&fit=crop"
                alt="Coffee Shop Vibes"
                className="w-full h-full object-cover"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="space-y-6"
            >
              <h2 className="font-serif text-4xl font-bold text-coffee-black">
                Cerita Tentang <span className="text-coffee-brown">Rindu</span>
              </h2>
              <p className="text-lg leading-relaxed text-gray-700">
                Kami percaya bahwa kopi bukan sekadar minuman, melainkan sebuah pengalaman.
                Di Toko Kopi Rindu, setiap biji kopi dipilih dengan hati-hati dan diseduh dengan penuh cinta
                untuk menghadirkan rasa yang tak terlupakan.
              </p>
              <p className="text-lg leading-relaxed text-gray-700">
                Datang dan nikmati suasana hangat kami, tempat di mana waktu berjalan lebih lambat
                dan setiap tegukan membawa ketenangan.
              </p>
              <Link href="/artikel/filosofi-kopi-rindu" className="inline-block text-coffee-brown font-semibold border-b-2 border-coffee-brown hover:text-coffee-gold hover:border-coffee-gold transition-colors">
                Baca Selengkapnya
              </Link>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
