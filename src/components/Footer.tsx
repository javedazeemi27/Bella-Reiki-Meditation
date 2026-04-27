import { Mail, Phone, MapPin, MessageCircle, Instagram, Facebook, Youtube } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-slate-300 pt-20 pb-10 px-4 md:px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 pb-16 border-b border-slate-800">
        <div className="space-y-6">
          <div className="flex flex-col">
            <span className="font-serif font-bold text-2xl text-white">Bella Reiki</span>
            <span className="text-xs uppercase tracking-widest text-slate-500">Center of Healing</span>
          </div>
          <p className="text-slate-400 leading-relaxed">
            Leading the way in holistic wellness and spiritual growth through professional training and therapy.
          </p>
          <div className="flex gap-4">
            <a href="#" className="p-2 bg-slate-800 rounded-lg hover:bg-purple-600 hover:text-white transition-all"><Instagram size={20} /></a>
            <a href="#" className="p-2 bg-slate-800 rounded-lg hover:bg-purple-600 hover:text-white transition-all"><Facebook size={20} /></a>
            <a href="#" className="p-2 bg-slate-800 rounded-lg hover:bg-purple-600 hover:text-white transition-all"><Youtube size={20} /></a>
          </div>
        </div>

        <div className="space-y-6">
          <h4 className="text-white font-bold tracking-wider">Quick Links</h4>
          <ul className="space-y-3">
            <li><Link to="/about" className="hover:text-purple-400 transition-colors">About Javed</Link></li>
            <li><Link to="/services" className="hover:text-purple-400 transition-colors">Services</Link></li>
            <li><Link to="/gallery" className="hover:text-purple-400 transition-colors">Gallery</Link></li>
            <li><Link to="/blog" className="hover:text-purple-400 transition-colors">Wellness Blog</Link></li>
          </ul>
        </div>

        <div className="space-y-6">
          <h4 className="text-white font-bold tracking-wider">Support</h4>
          <ul className="space-y-3">
            <li><Link to="/contact" className="hover:text-purple-400 transition-colors">Contact Us</Link></li>
            <li><Link to="/services" className="hover:text-purple-400 transition-colors">Booking Policy</Link></li>
            <li><Link to="/shop" className="hover:text-purple-400 transition-colors">Store Policy</Link></li>
            <li><a href="#" className="hover:text-purple-400 transition-colors">Privacy Policy</a></li>
          </ul>
        </div>

        <div className="space-y-6">
          <h4 className="text-white font-bold tracking-wider">Contact Info</h4>
          <div className="space-y-4">
            <a 
              href="tel:+923003060604" 
              className="flex items-center gap-3 hover:text-purple-400 transition-colors"
            >
              <Phone size={18} className="text-slate-500" />
              <span>+92 300 3060604</span>
            </a>
            <a 
              href="mailto:javedazeemi27@gmail.com" 
              className="flex items-center gap-3 hover:text-purple-400 transition-colors"
            >
              <Mail size={18} className="text-slate-500" />
              <span>javedazeemi27@gmail.com</span>
            </a>
            <div className="flex items-start gap-3">
              <MapPin size={18} className="text-slate-500 mt-1" />
              <span>Pakistan (Online & Local Sessions)</span>
            </div>
            <a 
              href="https://wa.me/+923003060604" 
              className="flex items-center gap-2 bg-green-500/10 text-green-500 px-4 py-2 rounded-xl text-sm font-bold w-fit hover:bg-green-500/20 transition-all border border-green-500/20"
            >
              <MessageCircle size={16} />
              WhatsApp Us
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-10 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-500">
        <p>© {currentYear} Bella Reiki and Meditation Center. All rights reserved.</p>
        <p>Design by Javed Akhtar</p>
      </div>
    </footer>
  );
}
