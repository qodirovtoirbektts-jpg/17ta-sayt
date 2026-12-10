import React from 'react';
import { TemplateItem } from '../types';
import { 
  Utensils, Laptop, Compass, GraduationCap, Home, Activity, Car, 
  Wrench, Code, Sparkles, Shield, Heart, Zap, Truck, Eye, FileCode, ExternalLink, Phone, MapPin 
} from 'lucide-react';

interface TemplateCatalogProps {
  templates: TemplateItem[];
  onSelectTemplate: (template: TemplateItem) => void;
  onOpenCodeModal: (template: TemplateItem) => void;
  selectedCategory: string;
  setSelectedCategory: (cat: string) => void;
  categories: string[];
}

export const TemplateCatalog: React.FC<TemplateCatalogProps> = ({
  templates,
  onSelectTemplate,
  onOpenCodeModal,
  selectedCategory,
  setSelectedCategory,
  categories
}) => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Utensils': return <Utensils className="w-5 h-5" />;
      case 'Laptop': return <Laptop className="w-5 h-5" />;
      case 'Compass': return <Compass className="w-5 h-5" />;
      case 'GraduationCap': return <GraduationCap className="w-5 h-5" />;
      case 'Home': return <Home className="w-5 h-5" />;
      case 'Activity': return <Activity className="w-5 h-5" />;
      case 'Car': return <Car className="w-5 h-5" />;
      case 'Wrench': return <Wrench className="w-5 h-5" />;
      case 'Code': return <Code className="w-5 h-5" />;
      case 'Sparkles': return <Sparkles className="w-5 h-5" />;
      case 'Shield': return <Shield className="w-5 h-5" />;
      case 'Heart': return <Heart className="w-5 h-5" />;
      case 'Zap': return <Zap className="w-5 h-5" />;
      case 'Truck': return <Truck className="w-5 h-5" />;
      default: return <Code className="w-5 h-5" />;
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      
      {/* Hero Banner inside Catalog */}
      <div className="mb-12 rounded-3xl bg-gradient-to-r from-slate-950 via-indigo-950 to-slate-900 p-8 sm:p-12 text-white shadow-2xl relative overflow-hidden">
        <div className="absolute -right-16 -top-16 w-96 h-96 bg-indigo-600/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute right-1/3 -bottom-20 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="relative z-10 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-amber-400 text-xs font-semibold mb-4 border border-white/10">
            <Sparkles className="w-3.5 h-3.5" /> 17ta Alohida Professional Sayt Shablonlari
          </div>
          <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-4">
            O'zbekiston Bizneslari Uchun 17ta Tayyor Veb-Sayt
          </h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-6">
            Har bir sayt o'zbek tilida, zamonaviy dizaynda, telefon raqamlari, manzillar va xizmatlar bilan to'liq tayyorlandi. Ularni istalgan vaqtda ko'rib chiqishingiz, kodini olib yoki GitHub va Vercelga alohida joylashingiz mumkin.
          </p>
          <div className="flex flex-wrap gap-3">
            <div className="flex items-center gap-2 text-xs bg-white/5 border border-white/10 rounded-xl px-3.5 py-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              <span>100% Responsive & Mobil Dizayn</span>
            </div>
            <div className="flex items-center gap-2 text-xs bg-white/5 border border-white/10 rounded-xl px-3.5 py-2">
              <span className="w-2 h-2 rounded-full bg-amber-400" />
              <span>To'liq Kod va Qo'llanma</span>
            </div>
          </div>
        </div>
      </div>

      {/* Category Filter Tabs (Desktop) */}
      <div className="hidden md:flex items-center gap-2 overflow-x-auto pb-4 mb-8 scrollbar-none">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 text-xs font-semibold rounded-xl transition-all whitespace-nowrap ${
              selectedCategory === cat
                ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 shadow-md'
                : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:border-slate-300'
            }`}
          >
            {cat === 'All' ? 'Barcha Shablonlar (17)' : cat}
          </button>
        ))}
      </div>

      {/* Templates Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {templates.map((tpl) => (
          <div 
            key={tpl.id}
            className="group bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm hover:shadow-xl hover:border-indigo-500/50 dark:hover:border-indigo-500/50 transition-all duration-300 flex flex-col overflow-hidden"
          >
            {/* Card Header gradient & badge */}
            <div className={`h-36 bg-gradient-to-r ${tpl.themeColor} p-6 flex flex-col justify-between relative overflow-hidden`}>
              <div className="absolute right-4 top-4 w-24 h-24 bg-white/10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-500" />
              
              <div className="flex items-center justify-between relative z-10">
                <span className="text-xs font-bold px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-white border border-white/20">
                  #{tpl.number} · {tpl.categoryUz}
                </span>
                <div className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur-md flex items-center justify-center text-white border border-white/20 shadow-inner">
                  {getIcon(tpl.iconName)}
                </div>
              </div>

              <div className="relative z-10">
                <span className="text-xs text-white/80 font-medium block mb-0.5">{tpl.heroBadge}</span>
                <h3 className="text-lg font-bold text-white tracking-tight group-hover:underline">
                  {tpl.title}
                </h3>
              </div>
            </div>

            {/* Card Body */}
            <div className="p-6 flex-1 flex flex-col justify-between gap-6">
              <div>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                  {tpl.description}
                </p>

                {/* Contact & Info */}
                <div className="space-y-2 mb-4 pt-3 border-t border-slate-100 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400">
                  <div className="flex items-center gap-2">
                    <Phone className="w-3.5 h-3.5 text-indigo-500 shrink-0" />
                    <span className="font-mono">{tpl.sampleData.phone}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                    <span className="truncate">{tpl.sampleData.address}</span>
                  </div>
                </div>

                {/* Features Pills */}
                <div className="flex flex-wrap gap-1.5">
                  {tpl.features.slice(0, 3).map((feat, idx) => (
                    <span key={idx} className="text-[11px] px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-medium">
                      {feat}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="grid grid-cols-2 gap-2 pt-2">
                <button
                  onClick={() => onSelectTemplate(tpl)}
                  className="flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl transition-colors shadow-sm"
                >
                  <Eye className="w-4 h-4" />
                  <span>Ko'rish</span>
                </button>
                <button
                  onClick={() => onOpenCodeModal(tpl)}
                  className="flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-bold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-xl transition-colors"
                >
                  <FileCode className="w-4 h-4" />
                  <span>Kod & GitHub</span>
                </button>
              </div>

            </div>
          </div>
        ))}
      </div>

    </div>
  );
};
