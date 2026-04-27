import { motion } from 'motion/react';

export default function Gallery() {
  const images = [
    { url: 'https://images.unsplash.com/photo-1545208393-216c7f2015fa', title: 'Morning Meditation' },
    { url: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773', title: 'Reiki Healing Session' },
    { url: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b', title: 'Sunset Yoga' },
    { url: 'https://images.unsplash.com/photo-1591343395582-99bf4eb11abc', title: 'Spiritual Retreat' },
    { url: 'https://images.unsplash.com/photo-1602852035513-3765103d1544', title: 'Incense Ritual' },
    { url: 'https://images.unsplash.com/photo-1508672019048-805c876b67e2', title: 'Zen Environment' }
  ];

  return (
    <div className="pt-32 pb-20 px-4 md:px-8 max-w-7xl mx-auto space-y-12">
      <div className="text-center space-y-4">
        <h1 className="text-5xl font-serif font-bold text-slate-900">Healing Moments</h1>
        <p className="text-slate-600">A visual journey through our sessions and peaceful environments.</p>
      </div>

      <div className="columns-1 sm:columns-2 lg:columns-3 gap-8 space-y-8">
        {images.map((img, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            className="relative group rounded-3xl overflow-hidden cursor-pointer"
          >
            <img
              src={`${img.url}?auto=format&fit=crop&q=80&w=800`}
              className="w-full object-cover transition-transform duration-700 group-hover:scale-110"
              alt={img.title}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
              <h4 className="text-white font-serif font-bold text-xl">{img.title}</h4>
              <p className="text-slate-300 text-sm">Bella Reiki Center</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
