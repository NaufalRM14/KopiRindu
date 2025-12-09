import { Coffee, MapPin, Phone, Instagram } from 'lucide-react';

export default function Footer() {
    return (
        <footer className="bg-coffee-black text-coffee-cream pt-12 pb-8 mt-auto">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">

                    {/* Brand Info */}
                    <div className="space-y-4">
                        <div className="flex items-center gap-2 font-serif text-xl font-bold tracking-wider text-coffee-gold">
                            <Coffee className="w-6 h-6" />
                            <span>TOKO KOPI RINDU</span>
                        </div>
                        <p className="text-sm text-gray-400 leading-relaxed">
                            Nikmati seduhan rindu setiap hari. Kami menyajikan kopi terbaik dengan suasana yang menghangatkan hati.
                        </p>
                    </div>

                    {/* Contact */}
                    <div className="space-y-4">
                        <h3 className="font-serif text-lg font-semibold text-coffee-gold">Hubungi Kami</h3>
                        <div className="space-y-2 text-sm text-gray-400">
                            <p className="flex items-start gap-2">
                                <MapPin className="w-4 h-4 mt-1 shrink-0" />
                                <span>Jl. Danau Ranau, Sawojajar, Malang 65138, Kota Malang, Jawa Timur</span>
                            </p>
                            <p className="flex items-center gap-2">
                                <Phone className="w-4 h-4" />
                                <span>081232854376</span>
                            </p>
                            <p className="flex items-center gap-2">
                                <Instagram className="w-4 h-4" />
                                <span>@kopirindu._</span>
                            </p>
                        </div>
                    </div>

                    {/* Hours */}
                    <div className="space-y-4">
                        <h3 className="font-serif text-lg font-semibold text-coffee-gold">Jam Buka</h3>
                        <div className="space-y-2 text-sm text-gray-400">
                            <p>Senin - Jumat: 08:00 - 22:00</p>
                            <p>Sabtu - Minggu: 09:00 - 23:00</p>
                        </div>
                    </div>
                </div>

                <div className="border-t border-gray-800 pt-8 text-center text-xs text-gray-500">
                    <p>&copy; {new Date().getFullYear()} Toko Kopi Rindu. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}
