"use client";

import { useEffect, useState } from 'react';
import { Settings, Calendar as CalendarIcon, Save } from 'lucide-react';

interface Booking {
    id: number;
    customerName: string;
    phone: string;
    serviceType: string;
    startTime: string;
    status: string;
}

export default function AdminPage() {
    const [activeTab, setActiveTab] = useState<'bookings' | 'settings'>('bookings');
    const [bookings, setBookings] = useState<Booking[]>([]);
    const [prompt, setPrompt] = useState('');
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        // Fetch bookings
        fetch('/api/bookings')
            .then(res => res.json())
            .then(data => setBookings(data));

        // Fetch settings
        fetch('/api/settings')
            .then(res => res.json())
            .then(data => setPrompt(data.prompt));
    }, []);

    const saveSettings = async () => {
        setSaving(true);
        await fetch('/api/settings', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ prompt })
        });
        setSaving(false);
        alert('Settings saved!');
    };

    return (
        <div className="min-h-screen bg-black text-white p-8">
            <header className="flex justify-between items-center mb-10 max-w-6xl mx-auto">
                <h1 className="text-3xl font-bold gradient-text">Admin Dashboard</h1>
                <div className="flex gap-4">
                    <button
                        onClick={() => setActiveTab('bookings')}
                        className={`flex items-center gap-2 px-4 py-2 rounded-full transition ${activeTab === 'bookings' ? 'bg-blue-600' : 'bg-zinc-800 hover:bg-zinc-700'}`}
                    >
                        <CalendarIcon size={18} /> Bookings
                    </button>
                    <button
                        onClick={() => setActiveTab('settings')}
                        className={`flex items-center gap-2 px-4 py-2 rounded-full transition ${activeTab === 'settings' ? 'bg-blue-600' : 'bg-zinc-800 hover:bg-zinc-700'}`}
                    >
                        <Settings size={18} /> AI Settings
                    </button>
                </div>
            </header>

            <main className="max-w-6xl mx-auto">
                {activeTab === 'bookings' ? (
                    <div className="bg-zinc-900 rounded-2xl border border-zinc-800 overflow-hidden">
                        <table className="w-full text-left">
                            <thead className="bg-zinc-800 text-zinc-400">
                                <tr>
                                    <th className="p-4">Customer</th>
                                    <th className="p-4">Service</th>
                                    <th className="p-4">Date/Time</th>
                                    <th className="p-4">Phone</th>
                                    <th className="p-4">Status</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-zinc-800">
                                {bookings.map(booking => (
                                    <tr key={booking.id} className="hover:bg-zinc-800/50 transition">
                                        <td className="p-4 font-medium">{booking.customerName}</td>
                                        <td className="p-4">{booking.serviceType}</td>
                                        <td className="p-4 text-zinc-400">
                                            {new Date(booking.startTime).toLocaleString()}
                                        </td>
                                        <td className="p-4 text-zinc-400">{booking.phone}</td>
                                        <td className="p-4">
                                            <span className="px-2 py-1 bg-green-500/20 text-green-400 rounded text-xs border border-green-500/30">
                                                {booking.status}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                                {bookings.length === 0 && (
                                    <tr>
                                        <td colSpan={5} className="p-8 text-center text-zinc-500">No bookings found.</td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                ) : (
                    <div className="max-w-2xl mx-auto">
                        <div className="bg-zinc-900 rounded-2xl border border-zinc-800 p-8">
                            <h2 className="text-xl font-bold mb-4">Gemini System Instruction</h2>
                            <p className="text-zinc-400 mb-4 text-sm">
                                Define how the LINE bot should behave. You can include pricing info, business hours, and tone of voice.
                            </p>
                            <textarea
                                className="w-full h-64 bg-zinc-950 border border-zinc-800 rounded-lg p-4 font-mono text-sm text-zinc-300 focus:ring-2 focus:ring-blue-600 outline-none resize-none"
                                value={prompt}
                                onChange={e => setPrompt(e.target.value)}
                                placeholder="You are a helpful car wash assistant..."
                            />
                            <div className="flex justify-end mt-4">
                                <button
                                    onClick={saveSettings}
                                    disabled={saving}
                                    className="flex items-center gap-2 px-6 py-2 bg-blue-600 hover:bg-blue-500 rounded-lg font-medium transition disabled:opacity-50"
                                >
                                    <Save size={18} />
                                    {saving ? 'Saving...' : 'Save Configuration'}
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
}
