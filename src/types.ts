export interface TemplateItem {
  id: string;
  number: number;
  title: string;
  category: string;
  categoryUz: string;
  description: string;
  iconName: string;
  themeColor: string;
  heroBadge: string;
  features: string[];
  sampleData: {
    phone: string;
    address: string;
    priceRange: string;
    items: { name: string; desc: string; nameDesc?: string; price: string }[];
  };
  files: {
    'index.html': string;
    'style.css': string;
    'script.js': string;
    'README.md': string;
  };
}
