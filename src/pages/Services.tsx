import { SERVICES } from '../constants';
import { CheckCircle2, Clock } from 'lucide-react';
import BookingForm from '../components/BookingForm';
import { motion } from 'motion/react';

export default function Services() {
  return (
    <div className="pt-32 pb-20 px-4 md:px-8 max-w-7xl mx-auto space-y-32">
      <div className="text-center space-y-4">
        <h1 className="text-5xl font-serif font-bold text-slate-900">Healing Services</h1>
        <p className="text-slate-600 max-w-2xl mx-auto">Discover the path to balance and vitality with our specialized holistic treatments.</p>
      </div>

      <div className="space-y-40">
        {SERVICES.map((service, idx) => (
          <motion.div
            key={service.id}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className={`flex flex-col ${idx % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} gap-12 items-center`}
          >
            <div className="w-full md:w-1/2">
              <img
                src={service.image}
                className="w-full aspect-video md:aspect-square object-cover rounded-[3rem] shadow-2xl"
                alt={service.title}
              />
            </div>
            <div className="w-full md:w-1/2 space-y-8">
              <div className="space-y-4">
                <h2 className="text-4xl font-serif font-bold text-slate-900">{service.title}</h2>
                <div className="flex items-center gap-2 text-purple-600 font-medium">
                  <Clock size={18} />
                  <span>{service.duration}</span>
                </div>
                <p className="text-lg text-slate-600 leading-relaxed">{service.description}</p>
              </div>

              <div className="space-y-4">
                <h4 className="font-bold text-slate-900 uppercase tracking-wider text-sm">Key Benefits</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {service.benefits.map((benefit) => (
                    <div key={benefit} className="flex items-center gap-2 text-slate-600">
                      <CheckCircle2 size={18} className="text-green-500" />
                      <span>{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <section className="bg-brand-sage/30 rounded-[4rem] p-12 md:p-20 text-center space-y-12">
        <div className="space-y-4">
          <h2 className="text-4xl font-serif font-bold text-slate-900">Ready to Start Your Journey?</h2>
          <p className="text-slate-600">Book your preferred session below and we will confirm your slot within 24 hours.</p>
        </div>
        <BookingForm />
      </section>
    </div>
  );
}
