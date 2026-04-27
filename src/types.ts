export interface Service {
  id: string;
  title: string;
  description: string;
  benefits: string[];
  duration: string;
  image: string;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  image: string;
  category: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  image: string;
}

export type Language = 'en' | 'ur' | 'sd';

export interface Translations {
  [key: string]: {
    en: string;
    ur: string;
    sd: string;
  };
}
