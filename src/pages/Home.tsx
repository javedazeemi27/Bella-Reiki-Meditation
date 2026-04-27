import { motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { TRANSLATIONS, SERVICES } from '../constants';
import { ArrowRight, Star, Heart, Shield } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Home() {
  const { language } = useLanguage();
  const t = TRANSLATIONS;

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center px-4 md:px-8 py-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1545208393-216c7f2015fa?auto=format&fit=crop&q=80&w=2000"
            className="w-full h-full object-cover opacity-20"
            alt="Nature Background"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-brand-blue/30 via-white to-white" />
        </div>

        <div className="max-w-7xl mx-auto w-full relative z-10 grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-purple-100 text-purple-700 rounded-full text-sm font-medium">
              <Sparkles size={16} />
              <span>Heal Your Mind, Body & Soul</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-serif font-bold text-slate-900 leading-tight">
              {t.welcome[language]}
            </h1>
            <p className="text-xl text-slate-600 max-w-lg leading-relaxed">
              {t.welcome_subtitle[language]}. Experience holistic healing through Reiki, Meditation, and Yoga guided by experts.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <Link
                to="/services"
                className="px-8 py-4 bg-purple-600 text-white rounded-2xl font-bold hover:bg-purple-700 shadow-xl shadow-purple-200 transition-all active:scale-95 flex items-center gap-2"
              >
                {t.book_now[language]}
                <ArrowRight size={20} />
              </Link>
              <Link
                to="/shop"
                className="px-8 py-4 bg-white text-slate-800 border border-slate-200 rounded-2xl font-bold hover:bg-slate-50 transition-all"
              >
                {t.shop_now[language]}
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative"
          >
            <div className="aspect-square rounded-full bg-brand-lavender absolute -inset-4 blur-3xl opacity-50" />
            <img
              src="https://images.unsplash.com/photo-1593811167562-9cef47bffcf8?auto=format&fit=crop&q=80&w=800"
              className="relative z-10 w-full aspect-square object-cover rounded-[3rem] shadow-2xl"
              alt="Meditation"
            />
            {/* Stats Overlay */}
            <div className="absolute -bottom-6 -left-6 z-20 glass-morphism p-6 rounded-3xl space-y-1">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-slate-200 flex items-center justify-center text-[10px] font-bold">
                    User
                  </div>
                ))}
              </div>
              <p className="text-sm font-bold text-slate-800">500+ Happy Seekers</p>
              <div className="flex text-yellow-400 gap-0.5">
                {[1, 2, 3, 4, 5].map((i) => <Star key={i} size={12} fill="currentColor" />)}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Intro to Javed Akhtar */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col md:flex-row gap-16 items-center">
          <div className="w-full md:w-5/12">
            <img
              src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=800"
              className="w-full rounded-[2rem] shadow-xl grayscale hover:grayscale-0 transition-all duration-700"
              alt="Javed Akhtar"
            />
          </div>
          <div className="w-full md:w-7/12 space-y-6">
            <h2 className="text-4xl font-serif font-bold text-slate-900">Guided by Javed Akhtar</h2>
            <p className="text-lg text-slate-600 leading-relaxed italic">
              "My mission is to help individuals achieve mental peace, emotional balance, and spiritual growth through time-honored practices of Reiki and Meditation."
            </p>
            <div className="grid grid-cols-2 gap-6 pt-4">
              <div className="p-6 bg-white rounded-2xl border border-slate-100 shadow-sm">
                <Heart className="text-red-400 mb-2" size={24} />
                <h4 className="font-bold">Compassionate Care</h4>
              </div>
              <div className="p-6 bg-white rounded-2xl border border-slate-100 shadow-sm">
                <Shield className="text-blue-400 mb-2" size={24} />
                <h4 className="font-bold">Trusted Expert</h4>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Highlight */}
      <section className="py-24 max-w-7xl mx-auto px-4 md:px-8">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-4xl font-serif font-bold text-slate-900">{t.featured_services[language]}</h2>
          <p className="text-slate-500 max-w-2xl mx-auto">Explore our range of spiritual and physical wellness programs designed to harmonize your energy.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {SERVICES.map((service, idx) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="group bg-white rounded-[2.5rem] overflow-hidden border border-slate-100 hover:shadow-2xl transition-all"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={service.image}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  alt={service.title}
                />
              </div>
              <div className="p-8 space-y-4">
                <h3 className="text-2xl font-serif font-bold text-slate-900">{service.title}</h3>
                <p className="text-slate-600 line-clamp-2">{service.description}</p>
                <div className="pt-4 flex items-center justify-between">
                  <span className="text-sm font-medium text-slate-400">{service.duration}</span>
                  <Link to="/services" className="text-purple-600 font-bold flex items-center gap-1 hover:gap-2 transition-all">
                    View Details <ArrowRight size={16} />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
      {/* Testimonials */}
      <section className="py-24 bg-brand-lavender/20">
        <div className="max-w-7xl mx-auto px-4 md:px-8 space-y-16">
          <div className="text-center space-y-4">
            <h2 className="text-4xl font-serif font-bold text-slate-900">What Our Seekers Say</h2>
            <p className="text-slate-500">Real stories from people who found their peace at Bella Reiki.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: "Sara Khan", text: "The Reiki sessions here transformed my anxiety into calm. Javed is a true healer.", city: "Karachi" },
              { name: "Ahmed Ali", text: "Best meditation training I've ever had. My focus at work has improved drastically.", city: "Islamabad" },
              { name: "Zainab B.", text: "High-quality yoga mats and a very peaceful environment. Highly recommended!", city: "Lahore" }
            ].map((t, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -10 }}
                className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-50 space-y-4"
              >
                <div className="flex text-yellow-400 gap-1">
                  {[1, 2, 3, 4, 5].map((i) => <Star key={i} size={16} fill="currentColor" />)}
                </div>
                <p className="text-slate-600 italic">"{t.text}"</p>
                <div>
                  <h4 className="font-bold text-slate-900">{t.name}</h4>
                  <p className="text-xs text-slate-400 font-medium uppercase tracking-widest">{t.city}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Preview */}
      <section className="py-24 max-w-7xl mx-auto px-4 md:px-8 space-y-12">
        <div className="flex justify-between items-end">
          <div className="space-y-4">
            <h2 className="text-4xl font-serif font-bold text-slate-900">Spiritual Moments</h2>
            <p className="text-slate-500">A glimpse into our world of peace.</p>
          </div>
          <Link to="/gallery" className="text-purple-600 font-bold flex items-center gap-2 hover:gap-3 transition-all mb-2">
            View Full Gallery <ArrowRight size={20} />
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 h-[400px]">
          <div className="col-span-1 row-span-2 rounded-3xl overflow-hidden">
            <img src="https://images.unsplash.com/photo-1545208393-216c7f2015fa?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-cover" alt="Meditate" />
          </div>
          <div className="col-span-2 rounded-3xl overflow-hidden">
            <img src="https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-cover" alt="Yoga" />
          </div>
          <div className="col-span-1 rounded-3xl overflow-hidden">
            <img src="https://images.unsplash.com/photo-1602852035513-3765103d1544?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-cover" alt="Healing" />
          </div>
          <div className="col-span-1 rounded-3xl overflow-hidden">
            <img src="https://images.unsplash.com/photo-1591343395582-99bf4eb11abc?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-cover" alt="Nature" />
          </div>
          <div className="col-span-2 rounded-3xl overflow-hidden">
            <img src="https://images.unsplash.com/photo-1508672019048-805c876b67e2?auto=format&fit=crop&q=80&w=800" className="w-full h-full object-cover" alt="Peace" />
          </div>
        </div>
      </section>
    </div>
  );
}

function Sparkles({ size, className }: { size: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="m12 3-1.912 5.813a2.01 2.01 0 0 1-1.275 1.275L3 12l5.813 1.912a2.01 2.01 0 0 1 1.275 1.275L12 21l1.912-5.813a2.01 2.01 0 0 1 1.275-1.275L21 12l-5.813-1.912a2.01 2.01 0 0 1-1.275-1.275L12 3Z" />
      <path d="M5 3v4" />
      <path d="M19 17v4" />
      <path d="M3 5h4" />
      <path d="M17 19h4" />
    </svg>
  );
}
