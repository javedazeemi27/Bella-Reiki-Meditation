import { BLOG_POSTS } from '../constants';
import { ArrowRight, Calendar, User } from 'lucide-react';
import { motion } from 'motion/react';

export default function Blog() {
  const posts = [
    ...BLOG_POSTS,
    {
      id: '2',
      title: 'Connecting with Reiki Energy',
      excerpt: 'Learn how Reiki can help you unblock your energy centers...',
      date: 'Nov 12, 2023',
      image: 'https://images.unsplash.com/photo-1591343395582-99bf4eb11abc?auto=format&fit=crop&q=80&w=800'
    },
    {
      id: '3',
      title: 'Yoga for Beginners: 5 Daily Poses',
      excerpt: 'Master these five foundational poses to improve your flexibility...',
      date: 'Dec 05, 2023',
      image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=800'
    }
  ];

  return (
    <div className="pt-32 pb-20 px-4 md:px-8 max-w-7xl mx-auto space-y-16">
      <div className="text-center space-y-4">
        <h1 className="text-5xl font-serif font-bold text-slate-900">Knowledge Center</h1>
        <p className="text-slate-600">Articles on meditation, spiritual healing, and holistic living.</p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
        {posts.map((post, idx) => (
          <motion.article
            key={post.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            viewport={{ once: true }}
            className="group space-y-6"
          >
            <div className="aspect-[16/10] overflow-hidden rounded-[2.5rem] shadow-lg border border-slate-100">
              <img
                src={post.image}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                alt={post.title}
              />
            </div>
            <div className="space-y-4 px-4">
              <div className="flex items-center gap-4 text-xs font-bold text-slate-400 uppercase tracking-widest">
                <div className="flex items-center gap-1">
                  <Calendar size={14} />
                  {post.date}
                </div>
                <div className="flex items-center gap-1">
                  <User size={14} />
                  Javed Akhtar
                </div>
              </div>
              <h3 className="text-2xl font-serif font-bold text-slate-900 group-hover:text-purple-600 transition-colors leading-tight">
                {post.title}
              </h3>
              <p className="text-slate-600 leading-relaxed">
                {post.excerpt}
              </p>
              <button className="text-purple-600 font-bold flex items-center gap-2 hover:gap-3 transition-all pt-2 border-b-2 border-purple-100 pb-1">
                Read Article <ArrowRight size={18} />
              </button>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  );
}
