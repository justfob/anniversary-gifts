export interface Anniversary {
  year: number;
  ordinal: string;
  slug: string;
  traditional: string[];
  modern: string[];
  gemstone?: string;
  flower?: string;
  color?: string;
  alias?: string;
  meaning: string;
  tagline: string;
  featured?: boolean;
}

export interface Material {
  slug: string;
  name: string;
  years: number[];
  color: string;
  description: string;
  symbol: string;
}

export interface ContentBlock {
  heading: string;
  body: string;
}

export type Retailer = 'Amazon' | 'Uncommon Goods' | 'SHOP.COM' | 'Etsy' | 'Not On The High Street';

export interface Gift {
  id: string;
  name: string;
  category: 'Jewelry & Accessories' | 'Home & Décor' | 'Kitchen & Bar' | 'Personalized Keepsakes';
  image: string;
  imageAlt: string;
  productUrl: string;
  retailer: Retailer;
  productTitle: string;
  priceRange: string;
  badge?: string;
  recipient: string;
  intro: string;
  blocks: ContentBlock[];
  specs: string[];
  pros: string[];
  cons: string[];
}
