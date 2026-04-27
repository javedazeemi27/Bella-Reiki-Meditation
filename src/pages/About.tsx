import { motion } from 'motion/react';
import { Award, Heart, Shield, Users } from 'lucide-react';

export default function About() {
  const stats = [
    { label: 'Years Experience', value: '10+' },
    { label: 'Healed Seekers', value: '500+' },
    { label: 'Classes Held', value: '1200+' },
    { label: 'Workshops', value: '50+' }
  ];

  return (
    <div className="pt-32 pb-20 px-4 md:px-8 max-w-7xl mx-auto space-y-24">
      <section className="grid md:grid-cols-2 gap-16 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -30 }} 
          whileInView={{ opacity: 1, x: 0 }} 
          viewport={{ once: true }}
          className="space-y-6"
        >
          <h1 className="text-5xl font-serif font-bold text-slate-900 leading-tight">About Javed Akhtar</h1>
          <p className="text-xl text-slate-600 leading-relaxed">
            As a dedicated Meditation Trainer, Reiki Healer, and Yoga Instructor, I have spent over a decade helping individuals navigate their spiritual journeys.
          </p>
          <div className="bg-brand-sage p-8 rounded-3xl border border-green-100 italic text-slate-700">
            "My mission is to help individuals achieve mental peace, emotional balance, and spiritual growth."
          </div>
        </motion.div>
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }} 
          whileInView={{ opacity: 1, scale: 1 }} 
          viewport={{ once: true }}
          className="relative"
        >
          <img
            src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=800"
            className="rounded-[3rem] shadow-2xl relative z-10"
            alt="Javed Akhtar Practice"
          />
          <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-brand-lavender rounded-full blur-[80px] -z-10 opacity-60" />
        </motion.div>
      </section>

      <section className="grid grid-cols-2 md:grid-cols-4 gap-8">
        {stats.map((stat) => (
          <div key={stat.label} className="text-center p-8 bg-white border border-slate-100 rounded-3xl shadow-sm hover:shadow-md transition-shadow">
            <div className="text-4xl font-serif font-bold text-purple-600 mb-2">{stat.value}</div>
            <div className="text-sm font-medium text-slate-500 uppercase tracking-widest">{stat.label}</div>
          </div>
        ))}
      </section>

      <section className="space-y-12">
        <h2 className="text-3xl font-serif font-bold text-center">Core Values</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { icon: <Heart className="text-red-400" />, title: 'Compassion', text: 'Healing with a gentle and understanding heart.' },
            { icon: <Shield className="text-blue-400" />, title: 'Integrity', text: 'Professionalism and honesty in every session.' },
            { icon: <Users className="text-purple-400" />, title: 'Community', text: 'Building a supportive network of peace-seekers.' }
          ].map((v) => (
            <div key={v.title} className="p-10 bg-slate-50 rounded-[2.5rem] border border-white text-center space-y-4">
              <div className="mx-auto w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-sm">
                {v.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-900">{v.title}</h3>
              <p className="text-slate-600">{v.text}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
