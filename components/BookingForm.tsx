"use client";

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Clock, Car, Phone, User, CheckCircle, Loader2 } from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: (string | undefined | null | false)[]) {
    return twMerge(clsx(inputs));
}

export default function BookingForm() {
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [formData, setFormData] = useState({
        customerName: '',
        phone: '',
        serviceType: 'Basic Wash',
        date: '',
        time: ''
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        // Combine date and time
        const startTime = new Date(`${formData.date}T${formData.time}`);

        try {
            const res = await fetch('/api/bookings', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    customerName: formData.customerName,
                    phone: formData.phone,
                    serviceType: formData.serviceType,
                    startTime: startTime.toISOString()
                })
            });

            if (res.ok) {
                setSuccess(true);
            } else {
                alert('Booking failed. Please try again.');
                setLoading(false);
            }
        } catch (err) {
            console.error(err);
            alert('Error submitting booking.');
            setLoading(false);
        }
    };

    if (success) {
        return (
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-12"
            >
                <div className="flex justify-center mb-6">
                    <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center border border-green-500/30">
                        <CheckCircle className="w-10 h-10 text-green-400" />
                    </div>
                </div>
                <h2 className="text-2xl font-bold text-white mb-2">Booking Confirmed!</h2>
                <p className="text-zinc-400 mb-8">We've sent a confirmation to your phone.</p>
                <button
                    onClick={() => { setSuccess(false); setLoading(false); }}
                    className="px-6 py-3 w-full bg-zinc-800 hover:bg-zinc-700 rounded-xl text-white font-medium transition"
                >
                    Book Another
                </button>
            </motion.div>
        );
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-5">

                {/* Service Type Selection */}
                <div className="space-y-2">
                    <label className="text-xs font-medium uppercase tracking-wider text-zinc-500 ml-1">Service</label>
                    <div className="relative">
                        <select
                            className="w-full bg-zinc-900/50 border border-zinc-700 rounded-xl p-4 text-white appearance-none focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                            value={formData.serviceType}
                            onChange={e => setFormData({ ...formData, serviceType: e.target.value })}
                        >
                            <option>Basic Wash ($30)</option>
                            <option>Premium Detail ($80)</option>
                            <option>Interior Deep Clean ($120)</option>
                            <option>Ceramic Coating ($300)</option>
                        </select>
                        <Car className="absolute right-4 top-4 text-zinc-500 pointer-events-none" size={20} />
                    </div>
                </div>

                {/* Date & Time Grid */}
                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <label className="text-xs font-medium uppercase tracking-wider text-zinc-500 ml-1">Date</label>
                        <div className="relative">
                            <input
                                type="date"
                                required
                                className="w-full bg-zinc-900/50 border border-zinc-700 rounded-xl p-4 text-white focus:ring-2 focus:ring-blue-500 outline-none transition min-h-[56px]"
                                onChange={e => setFormData({ ...formData, date: e.target.value })}
                            />
                        </div>
                    </div>
                    <div className="space-y-2">
                        <label className="text-xs font-medium uppercase tracking-wider text-zinc-500 ml-1">Time</label>
                        <div className="relative">
                            <input
                                type="time"
                                required
                                className="w-full bg-zinc-900/50 border border-zinc-700 rounded-xl p-4 text-white focus:ring-2 focus:ring-blue-500 outline-none transition min-h-[56px]"
                                onChange={e => setFormData({ ...formData, time: e.target.value })}
                            />
                        </div>
                    </div>
                </div>

                {/* Contact Info */}
                <div className="space-y-4">
                    <div className="relative group">
                        <User className="absolute left-4 top-4 text-zinc-500 group-focus-within:text-blue-500 transition" size={20} />
                        <input
                            type="text"
                            required
                            placeholder="Your Full Name"
                            className="w-full bg-zinc-900/50 border border-zinc-700 rounded-xl p-4 pl-12 text-white focus:ring-2 focus:ring-blue-500 outline-none transition placeholder:text-zinc-600"
                            onChange={e => setFormData({ ...formData, customerName: e.target.value })}
                        />
                    </div>

                    <div className="relative group">
                        <Phone className="absolute left-4 top-4 text-zinc-500 group-focus-within:text-blue-500 transition" size={20} />
                        <input
                            type="tel"
                            required
                            placeholder="Phone Number"
                            className="w-full bg-zinc-900/50 border border-zinc-700 rounded-xl p-4 pl-12 text-white focus:ring-2 focus:ring-blue-500 outline-none transition placeholder:text-zinc-600"
                            onChange={e => setFormData({ ...formData, phone: e.target.value })}
                        />
                    </div>
                </div>
            </div>

            <button
                type="submit"
                disabled={loading}
                className={cn(
                    "w-full btn-primary-gradient text-white font-bold py-4 rounded-xl shadow-lg shadow-blue-900/20 transform transition active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2",
                    loading ? "opacity-80" : "hover:scale-[1.02]"
                )}
            >
                {loading ? <Loader2 className="animate-spin" /> : 'Confirm Booking'}
            </button>

            <p className="text-center text-xs text-zinc-500 mt-4">
                By booking, you agree to our terms of service.
            </p>
        </form>
    );
}
