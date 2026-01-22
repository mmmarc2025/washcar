"use client";

import { motion } from "framer-motion";
import BookingForm from '@/components/BookingForm';
import { ArrowRight, ShieldCheck, Sparkles, Clock, Star } from 'lucide-react';

export default function Home() {
  return (
    <main className="min-h-screen relative overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute top-0 left-0 w-full h-full z-0 pointer-events-none">
        <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-blue-600/20 rounded-full blur-[128px]" />
        <div className="absolute bottom-[-10%] left-[-5%] w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-[128px]" />
      </div>

      {/* Hero Section */}
      <section className="relative z-10 pt-32 pb-20 px-4 md:px-6 max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16">
        <div className="flex-1 space-y-8 text-center md:text-left">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-900/30 border border-blue-500/30 text-blue-400 text-sm font-medium"
          >
            <Sparkles size={14} />
            <span>Premium Auto Detailing</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-5xl md:text-7xl font-bold leading-tight tracking-tight"
          >
            Give Your Car <br />
            <span className="text-gradient">The Royal Treatment</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg text-zinc-400 max-w-xl mx-auto md:mx-0 leading-relaxed"
          >
            Experience the ultimate shine with our extensive detailing services.
            From ceramic coating to interior deep cleaning, we treat every vehicle like a masterpiece.
          </motion.p>
        </div>

        {/* Booking Form Panel */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex-1 w-full max-w-md"
        >
          <div className="glass-panel rounded-3xl p-6 md:p-8 relative overflow-hidden shadow-2xl ring-1 ring-white/10">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-600 to-cyan-400" />
            <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
              Appointment <ArrowRight className="text-blue-500" />
            </h3>
            <BookingForm />
          </div>
        </motion.div>
      </section>

      {/* Features Grid */}
      <section className="relative z-10 py-24 px-4 bg-zinc-900/50 border-t border-white/5">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Choose Us?</h2>
            <p className="text-zinc-400">We don't just wash cars; we rejuvenate them.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: ShieldCheck,
                title: 'Ceramic Protection',
                desc: 'Long-lasting protection against UV rays and scratches with our premium coatings.'
              },
              {
                icon: Clock,
                title: 'Express & Detailed',
                desc: 'Choose from quick washes to full-day detail packages tailored to your schedule.'
              },
              {
                icon: Star,
                title: '5-Star Quality',
                desc: 'Rated #1 by over 500+ satisfied customers for our attention to detail.'
              },
            ].map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-card p-8 rounded-2xl hover:bg-white/5 transition duration-300 group"
              >
                <div className="w-12 h-12 rounded-xl bg-blue-600/20 flex items-center justify-center text-blue-400 mb-6 group-hover:scale-110 transition duration-300">
                  <feature.icon size={24} />
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-zinc-400 leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 border-t border-white/5 text-center bg-black/40">
        <p className="text-zinc-500 text-sm">
          &copy; 2026 Premium Car Wash Service. Built with UI/UX Pro Max Intelligence.
        </p>
      </footer>
    </main>
  );
}
