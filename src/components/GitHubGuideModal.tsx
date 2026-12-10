import React from 'react';
import { X, Github, Terminal, CheckCircle2, Layers, ExternalLink, Sparkles } from 'lucide-react';
import { templatesData } from '../data/templatesData';

interface GitHubGuideModalProps {
  onClose: () => void;
}

export const GitHubGuideModal: React.FC<GitHubGuideModalProps> = ({ onClose }) => {
  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-2 sm:p-6">
      <div className="w-full max-w-4xl h-[90vh] bg-slate-900 rounded-3xl border border-slate-800 shadow-2xl flex flex-col overflow-hidden">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-slate-900 border-b border-slate-800 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-purple-600 text-white flex items-center justify-center shadow-md">
              <Github className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white tracking-tight">
                17ta Saytni Alohida-Alohida GitHubga Joylash Yo'riqnomasi
              </h2>
              <p className="text-xs text-slate-400">Har bir shablon uchun alohida repozitoriy va Vercel deploy</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 sm:p-8 space-y-6 text-slate-300 text-sm">
          
          <div className="p-6 rounded-2xl bg-indigo-950/40 border border-indigo-500/30 flex items-start gap-4">
            <Sparkles className="w-6 h-6 text-indigo-400 shrink-0 mt-0.5" />
            <div>
              <h3 className="font-bold text-white text-base mb-1">Nima uchun 17ta alohida repozitoriy?</h3>
              <p className="text-slate-300 text-xs leading-relaxed">
                Foydalanuvchining talabiga ko'ra, har bir biznes yo'nalishi (restoran, e-commerce, turizm, tibbiyot, ta'lim va h.k.) o'zining mustaqil kod bazasiga ega bo'lishi kerak. Shunda ularni alohida domenlar orqali Vercel yoki Netlify da ishga tushirish juda qulay bo'ladi.
              </p>
            </div>
          </div>

          {/* Steps */}
          <div className="space-y-4">
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-400">Qadam-baqadam Ko'rsatma</h4>

            <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800 space-y-3">
              <div className="flex items-center gap-2 font-bold text-white text-sm">
                <span className="w-6 h-6 rounded-full bg-indigo-600 text-white flex items-center justify-center text-xs">1</span>
                <span>GitHub da yangi repozitoriy yarating</span>
              </div>
              <p className="text-xs text-slate-400 pl-8">
                GitHub.com ga kiring va har bir shablon uchun alohida nom bilan (masalan: <code className="text-indigo-400">milliy-choyxona</code>, <code className="text-indigo-400">texno-market</code>, <code className="text-indigo-400">ipak-yuli-turizm</code>) public repozitoriy oching.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800 space-y-3">
              <div className="flex items-center gap-2 font-bold text-white text-sm">
                <span className="w-6 h-6 rounded-full bg-indigo-600 text-white flex items-center justify-center text-xs">2</span>
                <span>Terminal orqali kodni bog'lang va yuklang</span>
              </div>
              <div className="pl-8 space-y-2">
                <p className="text-xs text-slate-400">Quyidagi buyruqlarni terminalingizda bajaring:</p>
                <pre className="p-3 rounded-xl bg-slate-900 font-mono text-[11px] text-indigo-300 overflow-x-auto">
{`git init
git add .
git commit -m "feat: 17ta professional uzbek sayt shablonlari"
git branch -M main
git remote add origin https://github.com/SIZNING_USERNAME/uzbek-sayt-shablonlari.git
git push -u origin main`}
                </pre>
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800 space-y-3">
              <div className="flex items-center gap-2 font-bold text-white text-sm">
                <span className="w-6 h-6 rounded-full bg-emerald-600 text-white flex items-center justify-center text-xs">3</span>
                <span>Vercel.com da Hosting qiling</span>
              </div>
              <p className="text-xs text-slate-400 pl-8">
                Vercel akkauntingizga kiring, <strong>Add New Project</strong> tugmasini bosing, GitHub repozitoriyingizni tanlang va <strong>Deploy</strong> tugmasini bosing. Bir necha soniyada saytingiz <code className="text-emerald-400">.vercel.app</code> domeni bilan tayyor bo'ladi!
              </p>
            </div>
          </div>

          {/* List of 17 templates */}
          <div className="space-y-3 pt-4 border-t border-slate-800">
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-400">17ta Sayt Ro'yxati</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {templatesData.map((tpl) => (
                <div key={tpl.id} className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex items-center gap-3">
                  <span className="w-6 h-6 rounded-lg bg-indigo-500/20 text-indigo-400 font-mono text-xs font-bold flex items-center justify-center shrink-0">
                    {tpl.number}
                  </span>
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-white truncate">{tpl.title}</div>
                    <div className="text-[11px] text-slate-400 truncate">{tpl.id}.uz</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
