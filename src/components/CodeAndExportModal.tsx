import React, { useState } from 'react';
import { TemplateItem } from '../types';
import { X, FileCode, Copy, Check, Download, Github, Terminal, ExternalLink } from 'lucide-react';

interface CodeAndExportModalProps {
  template: TemplateItem;
  onClose: () => void;
}

export const CodeAndExportModal: React.FC<CodeAndExportModalProps> = ({
  template,
  onClose
}) => {
  const [activeTab, setActiveTab] = useState<'index.html' | 'style.css' | 'script.js' | 'README.md' | 'github'>('index.html');
  const [copied, setCopied] = useState(false);

  const currentCode = template.files[activeTab === 'github' ? 'README.md' : activeTab];

  const handleCopy = () => {
    navigator.clipboard.writeText(currentCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadZip = () => {
    // Create a zip bundle download simulation via Blob
    const content = `=== ${template.title} (${template.id}) ===\n\n` +
      `--- index.html ---\n${template.files['index.html']}\n\n` +
      `--- style.css ---\n${template.files['style.css']}\n\n` +
      `--- script.js ---\n${template.files['script.js']}\n\n` +
      `--- README.md ---\n${template.files['README.md']}\n`;

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${template.id}-shablon.txt`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-2 sm:p-6">
      <div className="w-full max-w-4xl h-[90vh] bg-slate-900 rounded-3xl border border-slate-800 shadow-2xl flex flex-col overflow-hidden">
        
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-slate-900 border-b border-slate-800 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-600/20 text-indigo-400 flex items-center justify-center border border-indigo-500/30">
              <FileCode className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white tracking-tight">
                {template.title} — Manba Kodi & GitHub Eksport
              </h2>
              <p className="text-xs text-slate-400">Shablon #{template.number} | Alohida repozitoriy uchun tayyor</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex items-center justify-between px-6 bg-slate-950 border-b border-slate-800 overflow-x-auto shrink-0">
          <div className="flex items-center gap-1">
            {(['index.html', 'style.css', 'script.js', 'README.md', 'github'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-3 text-xs font-semibold border-b-2 transition-colors whitespace-nowrap ${
                  activeTab === tab
                    ? 'border-indigo-500 text-white bg-slate-900/50'
                    : 'border-transparent text-slate-400 hover:text-slate-200'
                }`}
              >
                {tab === 'github' ? '🚀 GitHub va Vercel' : tab}
              </button>
            ))}
          </div>

          {activeTab !== 'github' && (
            <div className="flex items-center gap-2">
              <button
                onClick={handleCopy}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg transition-colors"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                {copied ? "Nusxalandi!" : "Kodni Nusxalash"}
              </button>
              <button
                onClick={handleDownloadZip}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg transition-colors shadow-sm"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Yuklab Olish</span>
              </button>
            </div>
          )}
        </div>

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto p-6 bg-slate-950 font-mono text-xs">
          {activeTab === 'github' ? (
            <div className="space-y-6 text-slate-300 font-sans">
              <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800">
                <h3 className="text-base font-bold text-white mb-2 flex items-center gap-2">
                  <Github className="w-5 h-5 text-indigo-400" />
                  Bu shablonni alohida GitHub repozitoriyiga joylash tartibi:
                </h3>
                <p className="text-slate-400 text-xs leading-relaxed mb-4">
                  Har bir saytni o'zining alohida GitHub papkasiga joylab, keyin Vercel yoki Netlify orqali alohida domen bilan ulashingiz mumkin.
                </p>

                <div className="space-y-4">
                  <div className="p-4 rounded-xl bg-slate-950 border border-slate-800">
                    <span className="text-xs font-bold text-indigo-400 block mb-1">1-Qadam: Kompyuteringizda papka yarating</span>
                    <code className="text-slate-300 block bg-slate-900 p-2 rounded text-[11px] mt-1">
                      mkdir {template.id}<br/>
                      cd {template.id}
                    </code>
                  </div>

                  <div className="p-4 rounded-xl bg-slate-950 border border-slate-800">
                    <span className="text-xs font-bold text-indigo-400 block mb-1">2-Qadam: Fayllarni joylashtiring (index.html, style.css, script.js)</span>
                    <p className="text-slate-400 text-xs">Yuqoridagi tablardan fayl kodlarini ko'chirib, o'z kompyuteringizda shu nomdagi fayllarga saqlang.</p>
                  </div>

                  <div className="p-4 rounded-xl bg-slate-950 border border-slate-800">
                    <span className="text-xs font-bold text-indigo-400 block mb-1">3-Qadam: GitHub ga Git orqali yuklash</span>
                    <code className="text-slate-300 block bg-slate-900 p-2 rounded text-[11px] mt-1">
                      git init<br/>
                      git add .<br/>
                      git commit -m "Initial commit for {template.title}"<br/>
                      git branch -M main<br/>
                      git remote add origin https://github.com/SIZNING_USERNAME/{template.id}.git<br/>
                      git push -u origin main
                    </code>
                  </div>

                  <div className="p-4 rounded-xl bg-slate-950 border border-slate-800">
                    <span className="text-xs font-bold text-emerald-400 block mb-1">4-Qadam: Vercel yoki Netlify ga ulash</span>
                    <p className="text-slate-400 text-xs">Vercel.com ga kiring &rarr; "Add New Project" &rarr; GitHub repozitoriyingizni tanlang &rarr; <strong>Deploy</strong> tugmasini bosing!</p>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <pre className="text-slate-200 whitespace-pre-wrap leading-relaxed">
              {currentCode}
            </pre>
          )}
        </div>

      </div>
    </div>
  );
};
