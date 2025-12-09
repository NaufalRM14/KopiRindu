'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Clock, Calendar, CheckCircle, XCircle } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function JadwalPage() {
    const [isOpen, setIsOpen] = useState(false);
    const [currentTime, setCurrentTime] = useState(new Date());

    useEffect(() => {
        // Update time every minute
        const timer = setInterval(() => {
            setCurrentTime(new Date());
        }, 60000);

        return () => clearInterval(timer);
    }, []);

    useEffect(() => {
        const day = currentTime.getDay(); // 0 = Sunday, 1 = Monday, ...
        const hour = currentTime.getHours();

        let openToday = false;

        // Mon (1) - Fri (5): 08:00 - 22:00
        if (day >= 1 && day <= 5) {
            if (hour >= 8 && hour < 22) openToday = true;
        }
        // Sat (6) - Sun (0): 09:00 - 23:00
        else {
            if (hour >= 9 && hour < 23) openToday = true;
        }

        setIsOpen(openToday);
    }, [currentTime]);

    const schedule = [
        { day: 'Senin', hours: '08:00 - 22:00' },
        { day: 'Selasa', hours: '08:00 - 22:00' },
        { day: 'Rabu', hours: '08:00 - 22:00' },
        { day: 'Kamis', hours: '08:00 - 22:00' },
        { day: 'Jumat', hours: '08:00 - 22:00' },
        { day: 'Sabtu', hours: '09:00 - 23:00', highlight: true },
        { day: 'Minggu', hours: '09:00 - 23:00', highlight: true },
    ];

    return (
        <div className="min-h-screen bg-coffee-cream py-12 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
            <div className="max-w-3xl w-full">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="bg-white rounded-3xl shadow-xl overflow-hidden"
                >
                    <div className="bg-coffee-brown p-8 text-center text-coffee-cream">
                        <h1 className="font-serif text-4xl font-bold mb-4 flex justify-center items-center gap-3">
                            <Clock className="w-10 h-10 text-coffee-gold" />
                            Jam Operasional
                        </h1>
                        <p className="text-coffee-cream/80 text-lg">
                            Datanglah saat kami menyeduh kehangatan untukmu.
                        </p>
                    </div>

                    <div className="p-8 md:p-12">
                        {/* Status Badge */}
                        <div className="flex justify-center mb-10">
                            <div
                                className={cn(
                                    "flex items-center gap-3 px-8 py-4 rounded-full text-xl font-bold tracking-wide shadow-md transition-all duration-500",
                                    isOpen
                                        ? "bg-green-100 text-green-800 border-2 border-green-200"
                                        : "bg-red-100 text-red-800 border-2 border-red-200"
                                )}
                            >
                                {isOpen ? (
                                    <>
                                        <CheckCircle className="w-8 h-8" />
                                        <span>SEKARANG BUKA</span>
                                    </>
                                ) : (
                                    <>
                                        <XCircle className="w-8 h-8" />
                                        <span>SEKARANG TUTUP</span>
                                    </>
                                )}
                            </div>
                        </div>

                        {/* Schedule List */}
                        <div className="space-y-4">
                            {schedule.map((slot, index) => (
                                <div
                                    key={slot.day}
                                    className={cn(
                                        "flex justify-between items-center p-4 rounded-xl transition-colors",
                                        slot.highlight ? "bg-coffee-cream/30" : "hover:bg-gray-50",
                                        new Date().getDay() === (index + 1) % 7 && "ring-2 ring-coffee-gold bg-coffee-gold/10" // Highlight current day
                                    )}
                                >
                                    <div className="flex items-center gap-3">
                                        <Calendar className="w-5 h-5 text-gray-400" />
                                        <span className="font-semibold text-coffee-black text-lg">{slot.day}</span>
                                    </div>
                                    <span className="font-mono font-medium text-gray-600">{slot.hours}</span>
                                </div>
                            ))}
                        </div>

                        <div className="mt-12 text-center">
                            <p className="text-gray-500 italic text-sm">
                                *Jam operasional dapat berubah sewaktu-waktu pada hari libur nasional.
                            </p>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
