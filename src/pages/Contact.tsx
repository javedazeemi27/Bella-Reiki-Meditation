import { Globe, MapPin, Mail, Phone, MessageCircle } from 'lucide-react';
import BookingForm from '../components/BookingForm';
import { motion } from 'motion/react';

export default function Contact() {
  const contactInfo = [
    {
      icon: <Phone className="text-purple-600" />,
      label: 'Call Us',
      value: '+92 300 3060604',
      href: 'tel:+923003060604'
    },
    {
      icon: <Mail className="text-purple-600" />,
      label: 'Email Support',
      value: 'javedazeemi27@gmail.com',
      href: 'mailto:javedazeemi27@gmail.com'
    },
    {
      icon: <MessageCircle className="text-green-500" />,
      label: 'WhatsApp',
      value: '+92 300 3060604',
      href: 'https://wa.me/+923003060604'
    }
  ];

  return (
    <div className="pt-32 pb-20 px-4 md:px-8 max-w-7xl mx-auto space-y-20">
      <div className="text-center space-y-4">
        <h1 className="text-5xl font-serif font-bold text-slate-900">Get in Touch</h1>
        <p className="text-slate-600 max-w-2xl mx-auto">We are here to support your healing journey. Reach out to us for bookings or inquiries.</p>
      </div>

      <div className="grid md:grid-cols-3 gap-16">
        <div className="md:col-span-2">
          <div className="bg-white rounded-[3rem] p-8 md:p-12 shadow-2xl border border-slate-50">
            <h2 className="text-3xl font-serif font-bold text-slate-900 mb-8">Send a Message</h2>
            <BookingForm />
          </div>
        </div>

        <div className="space-y-12">
          <div className="space-y-8">
            <h3 className="text-2xl font-serif font-bold text-slate-900">Contact Details</h3>
            <div className="space-y-6">
              {contactInfo.map((info) => (
                <a
                  key={info.label}
                  href={info.href}
                  className="flex items-start gap-4 p-6 bg-slate-50 rounded-2xl border border-slate-100 hover:border-purple-200 transition-all group"
                >
                  <div className="p-3 bg-white rounded-xl shadow-sm group-hover:scale-110 transition-transform">
                    {info.icon}
                  </div>
                  <div>
                    <h5 className="text-xs font-bold text-slate-400 uppercase tracking-widest">{info.label}</h5>
                    <p className="text-lg font-medium text-slate-900">{info.value}</p>
                  </div>
                </a>
              ))}
            </div>
          </div>

          <div className="p-8 bg-brand-lavender/30 rounded-[2.5rem] space-y-4">
            <h4 className="text-xl font-serif font-bold text-slate-900">Global Reach</h4>
            <div className="flex items-center gap-2 text-slate-600">
              <Globe size={20} className="text-purple-400" />
              <span>Available in English, Urdu, Sindhi</span>
            </div>
            <div className="flex items-center gap-2 text-slate-600">
              <MapPin size={20} className="text-purple-400" />
              <span>Online Sessions Worldwide (Zoom/Meet)</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
