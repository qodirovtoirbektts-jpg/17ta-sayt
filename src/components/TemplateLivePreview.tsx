import React, { useState } from 'react';
import { TemplateItem } from '../types';
import { X, Smartphone, Monitor, Phone, MapPin, CheckCircle2, Send, ShoppingBag, ArrowRight } from 'lucide-react';

interface TemplateLivePreviewProps {
  template: TemplateItem;
  onClose: () => void;
  onOpenCode: (template: TemplateItem) => void;
}

export const TemplateLivePreview: React.FC<TemplateLivePreviewProps> = ({
  template,
  onClose,
  onOpenCode
}) => {
  const [isMobileView, setIsMobileView] = useState(false);
  const [orderSubmitted, setOrderSubmitted] = useState(false);
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [selectedItem, setSelectedItem] = useState(template.sampleData.items[0]?.name || '');

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName || !customerPhone) return;
    setOrderSubmitted(true);
    setTimeout(() => {
      setOrderSubmitted(false);
      setCustomerName('');
      setCustomerPhone('');
    }, 4000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-2 sm:p-6">
      <div className="w-full max-w-6xl h-[94vh] bg-slate-900 rounded-3xl border border-slate-800 shadow-2xl flex flex-col overflow-hidden">
        
        {/* Modal Top Bar */}
        <div className="flex items-center justify-between px-6 py-4 bg-slate-900 border-b border-slate-800 shrink-0">
          <div className="flex items-center gap-3">
            <span className="text-xs font-bold px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-400 border border-indigo-500/30">
              Shablon #{template.number}
            </span>
            <h2 className="text-lg font-bold text-white tracking-tight">
              {template.title} — Jonli Ko'rinish
            </h2>
          </div>

          <div className="flex items-center gap-3">
            {/* Viewport Toggle */}
            <div className="hidden sm:flex items-center gap-1 bg-slate-800 p-1 rounded-xl border border-slate-700">
              <button
                onClick={() => setIsMobileView(false)}
                className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg transition-colors ${
                  !isMobileView ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                <Monitor className="w-3.5 h-3.5" /> Desktop
              </button>
              <button
                onClick={() => setIsMobileView(true)}
                className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg transition-colors ${
                  isMobileView ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                <Smartphone className="w-3.5 h-3.5" /> Mobil
              </button>
            </div>

            <button
              onClick={() => onOpenCode(template)}
              className="px-4 py-2 text-xs font-bold bg-slate-800 hover:bg-slate-700 text-white rounded-xl border border-slate-700 transition-colors"
            >
              Kodni Ko'rish & GitHub
            </button>

            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Browser Mockup Container */}
        <div className="flex-1 bg-slate-950 p-2 sm:p-6 overflow-y-auto flex items-center justify-center">
          <div className={`transition-all duration-300 w-full ${isMobileView ? 'max-w-sm' : 'max-w-5xl'} bg-white dark:bg-slate-900 rounded-2xl shadow-2xl overflow-hidden border border-slate-800 flex flex-col`}>
            
            {/* Simulated browser bar */}
            <div className="bg-slate-900 px-4 py-3 border-b border-slate-800 flex items-center justify-between text-xs text-slate-400 shrink-0">
              <div className="flex items-center gap-2">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500/80" />
                  <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                </div>
                <div className="bg-slate-800 px-3 py-1 rounded-md text-slate-300 font-mono text-[11px] ml-4 flex items-center gap-1">
                  <span>https://{template.id}.uz</span>
                </div>
              </div>
              <div className="text-[11px] text-emerald-400 font-medium">SSL Himoyalangan</div>
            </div>

            {/* Template Live Render Body */}
            <div className="flex-1 overflow-y-auto text-slate-900 dark:text-slate-100">
              
              {/* Header navbar */}
              <header className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between bg-white dark:bg-slate-900 sticky top-0 z-20">
                <div className="font-extrabold text-base tracking-tight text-indigo-600 dark:text-indigo-400">
                  {template.title}
                </div>
                <nav className="hidden md:flex items-center gap-6 text-xs font-semibold text-slate-600 dark:text-slate-300">
                  <a href="#services" className="hover:text-indigo-600">Xizmatlar</a>
                  <a href="#about" className="hover:text-indigo-600">Biz Haqimizda</a>
                  <a href="#contact" className="hover:text-indigo-600">Aloqa</a>
                </nav>
                <a href="#contact" className="px-3.5 py-2 text-xs font-bold text-white bg-indigo-600 rounded-xl hover:bg-indigo-700 transition-colors">
                  Bog'lanish
                </a>
              </header>

              {/* Hero Section */}
              <section className={`py-12 px-6 bg-gradient-to-r ${template.themeColor} text-white text-center`}>
                <span className="inline-block px-3 py-1 rounded-full bg-white/20 text-xs font-bold mb-3 backdrop-blur-md">
                  {template.heroBadge}
                </span>
                <h2 className="text-2xl sm:text-4xl font-black tracking-tight mb-3">
                  {template.title}
                </h2>
                <p className="max-w-xl mx-auto text-sm sm:text-base text-white/90 mb-6">
                  {template.description}
                </p>
                <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-medium text-white/90">
                  <div className="flex items-center gap-1.5 bg-black/20 px-3 py-1.5 rounded-lg backdrop-blur-md">
                    <Phone className="w-3.5 h-3.5 text-amber-300" /> {template.sampleData.phone}
                  </div>
                  <div className="flex items-center gap-1.5 bg-black/20 px-3 py-1.5 rounded-lg backdrop-blur-md">
                    <MapPin className="w-3.5 h-3.5 text-rose-300" /> {template.sampleData.address}
                  </div>
                </div>
              </section>

              {/* Products / Services Section */}
              <section id="services" className="py-12 px-6 bg-slate-50 dark:bg-slate-900/50">
                <div className="max-w-4xl mx-auto">
                  <div className="text-center mb-8">
                    <h3 className="text-xl font-bold tracking-tight mb-2">Asosiy Xizmatlar va Narxlar</h3>
                    <p className="text-xs text-slate-500">Narxlar O'zbekiston bozoriga moslashtirilgan</p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {template.sampleData.items.map((item, idx) => (
                      <div key={idx} className="bg-white dark:bg-slate-800 p-5 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm flex flex-col justify-between">
                        <div>
                          <h4 className="font-bold text-sm mb-1">{item.name}</h4>
                          <p className="text-xs text-slate-500 dark:text-slate-400 mb-3">{item.desc}</p>
                        </div>
                        <div className="flex items-center justify-between pt-3 border-t border-slate-100 dark:border-slate-700">
                          <span className="text-xs font-extrabold text-indigo-600 dark:text-indigo-400">{item.price}</span>
                          <button
                            onClick={() => setSelectedItem(item.name)}
                            className="px-3 py-1.5 text-xs font-bold bg-indigo-50 dark:bg-indigo-900/50 text-indigo-600 dark:text-indigo-300 rounded-lg hover:bg-indigo-100 transition-colors"
                          >
                            Tanlash
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              {/* Interactive Booking / Order Form */}
              <section id="contact" className="py-12 px-6 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800">
                <div className="max-w-xl mx-auto bg-slate-50 dark:bg-slate-800/80 p-8 rounded-3xl border border-slate-200 dark:border-slate-700">
                  <h3 className="text-lg font-bold mb-2 text-center">Buyurtma berish / Bog'lanish</h3>
                  <p className="text-xs text-slate-500 text-center mb-6">Ma'lumotlaringizni qoldiring, tez orada siz bilan bog'lanamiz.</p>

                  {orderSubmitted ? (
                    <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-900/50 text-emerald-700 dark:text-emerald-300 flex items-center gap-3 text-sm font-medium">
                      <CheckCircle2 className="w-5 h-5 shrink-0" />
                      <div>
                        Buyurtmangiz qabul qilindi! operator tez orada qo'ng'iroq qiladi.
                      </div>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmitOrder} className="space-y-4">
                      <div>
                        <label className="block text-xs font-semibold mb-1">Tanlangan xizmat / mahsulot:</label>
                        <input
                          type="text"
                          value={selectedItem}
                          onChange={(e) => setSelectedItem(e.target.value)}
                          className="w-full px-3 py-2 text-xs rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700"
                        />
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-semibold mb-1">Ismingiz:</label>
                          <input
                            type="text"
                            required
                            value={customerName}
                            onChange={(e) => setCustomerName(e.target.value)}
                            placeholder="Anvar Qodirov"
                            className="w-full px-3 py-2 text-xs rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold mb-1">Telefon raqamingiz:</label>
                          <input
                            type="text"
                            required
                            value={customerPhone}
                            onChange={(e) => setCustomerPhone(e.target.value)}
                            placeholder="+998 90 123-45-67"
                            className="w-full px-3 py-2 text-xs rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700"
                          />
                        </div>
                      </div>
                      <button
                        type="submit"
                        className="w-full py-3 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl transition-colors shadow-md flex items-center justify-center gap-2"
                      >
                        <Send className="w-4 h-4" /> Buyurtmani Yuborish
                      </button>
                    </form>
                  )}
                </div>
              </section>

              {/* Footer */}
              <footer className="py-6 px-6 bg-slate-900 text-slate-400 text-xs text-center border-t border-slate-800">
                <p>© 2026 {template.title}. Barcha huquqlar himoyalangan. O'zbekiston, Toshkent.</p>
              </footer>

            </div>

          </div>
        </div>

      </div>
    </div>
  );
};
