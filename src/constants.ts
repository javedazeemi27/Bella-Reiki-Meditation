import { Service, Product, BlogPost, Translations } from './types';

export const SERVICES: Service[] = [
  {
    id: 'meditation',
    title: 'Meditation Classes',
    description: 'Guided sessions to help you find stillness in a noisy world.',
    benefits: ['Reduced stress', 'Improved focus', 'Emotional balance'],
    duration: '45-60 Minutes',
    image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'reiki',
    title: 'Reiki Therapy',
    description: 'Energy healing sessions to restore your natural balance.',
    benefits: ['Spiritual healing', 'Pain relief', 'Deep relaxation'],
    duration: '60 Minutes',
    image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'yoga',
    title: 'Yoga Training',
    description: 'Physical poses combined with breathwork for total wellness.',
    benefits: ['Flexibility', 'Strength', 'Mind-body connection'],
    duration: '75 Minutes',
    image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=800'
  }
];

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Eco-Friendly Yoga Mat',
    price: 45,
    description: 'Non-slip, biodegradable material for your daily practice.',
    image: 'https://images.unsplash.com/photo-1592419044706-39796d40f98c?auto=format&fit=crop&q=80&w=400',
    category: 'Yoga'
  },
  {
    id: '2',
    name: 'Meditation Cushion',
    price: 35,
    description: 'Ergonomic support for long sitting sessions.',
    image: 'https://images.unsplash.com/photo-1512438248247-f0f2a5a8b7f0?auto=format&fit=crop&q=80&w=400',
    category: 'Meditation'
  },
  {
    id: '3',
    name: 'Natural Incense Sticks',
    price: 15,
    description: 'Hand-rolled sandalwood for a calming atmosphere.',
    image: 'https://images.unsplash.com/photo-1602852035513-3765103d1544?auto=format&fit=crop&q=80&w=400',
    category: 'Aromatherapy'
  },
  {
    id: '4',
    name: 'Amethyst Crystal Set',
    price: 25,
    description: 'Charged stones for protection and clarity.',
    image: 'https://images.unsplash.com/photo-1572044810697-393fcb9bd98f?auto=format&fit=crop&q=80&w=400',
    category: 'Healing'
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: '1',
    title: '5 Benefits of Daily Meditation',
    excerpt: 'Explore how 10 minutes a day can transform your mental health...',
    date: 'Oct 24, 2023',
    image: 'https://images.unsplash.com/photo-1508672019048-805c876b67e2?auto=format&fit=crop&q=80&w=600'
  }
];

export const TRANSLATIONS: Translations = {
  welcome: {
    en: 'Welcome to Bella Reiki and Meditation Center',
    ur: 'بیلا ریکی اور مراقبہ سینٹر میں خوش آمدید',
    sd: 'بيلا ريڪي ۽ مراقبا سينٽر ۾ ڀليڪار'
  },
  welcome_subtitle: {
    en: 'Your Journey to Inner Peace Begins Here',
    ur: 'آپ کے اندرونی سکون کا سفر یہاں سے شروع ہوتا ہے',
    sd: 'توهان جي اندروني سڪون جو سفر هتان شروع ٿئي ٿو'
  },
  book_now: {
    en: 'Book Session',
    ur: 'سیشن بک کریں',
    sd: 'سيشن بڪ ڪريو'
  },
  join_classes: {
    en: 'Join Classes',
    ur: 'کلاسزمیں شامل ہوں',
    sd: 'ڪلاسن ۾ شامل ٿيو'
  },
  shop_now: {
    en: 'Shop Now',
    ur: 'ابھی خریدیں',
    sd: 'ھاڻي خريد ڪريو'
  },
  featured_services: {
    en: 'Healing Services',
    ur: 'شفائی خدمات',
    sd: 'شفائي خدمتون'
  }
};
