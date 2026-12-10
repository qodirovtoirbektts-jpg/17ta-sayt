import React, { useState, useMemo } from 'react';
import { templatesData } from './data/templatesData';
import { TemplateItem } from './types';
import { Navbar } from './components/Navbar';
import { TemplateCatalog } from './components/TemplateCatalog';
import { TemplateLivePreview } from './components/TemplateLivePreview';
import { CodeAndExportModal } from './components/CodeAndExportModal';
import { GitHubGuideModal } from './components/GitHubGuideModal';
import { Layers, Github, Sparkles, Heart } from 'lucide-react';

export default function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activePreviewTemplate, setActivePreviewTemplate] = useState<TemplateItem | null>(null);
  const [activeCodeTemplate, setActiveCodeTemplate] = useState<TemplateItem | null>(null);
  const [showGithubGuide, setShowGithubGuide] = useState(false);

  // Extract unique categories in Uzbek
  const categories = useMemo(() => {
    const cats = ['All', ...Array.from(new Set(templatesData.map(t => t.categoryUz)))];
    return cats;
  }, []);

  // Filter templates
  const filteredTemplates = useMemo(() => {
    return templatesData.filter(tpl => {
      const matchesSearch = 
        tpl.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        tpl.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        tpl.categoryUz.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesCategory = selectedCategory === 'All' || tpl.categoryUz === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [searchTerm, selectedCategory]);

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col transition-colors">
      
      {/* Top Navbar */}
      <Navbar
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        categories={categories}
        onOpenGithubGuide={() => setShowGithubGuide(true)}
      />

      {/* Main Catalog View */}
      <main className="flex-1">
        <TemplateCatalog
          templates={filteredTemplates}
          onSelectTemplate={(tpl) => setActivePreviewTemplate(tpl)}
          onOpenCodeModal={(tpl) => setActiveCodeTemplate(tpl)}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          categories={categories}
        />
      </main>

      {/* Footer */}
      <footer className="mt-16 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center font-bold">
              17
            </div>
            <div>
              <div className="font-extrabold text-sm">Uzbek Website Templates Hub</div>
              <div className="text-xs text-slate-500">17ta professional o'zbek sayt shablonlari & GitHub / Vercel eksport</div>
            </div>
          </div>
          
          <div className="flex items-center gap-4 text-xs text-slate-500">
            <span>Toshkent, O'zbekiston</span>
            <span>·</span>
            <span>2026</span>
          </div>
        </div>
      </footer>

      {/* Modals */}
      {activePreviewTemplate && (
        <TemplateLivePreview
          template={activePreviewTemplate}
          onClose={() => setActivePreviewTemplate(null)}
          onOpenCode={(tpl) => {
            setActivePreviewTemplate(null);
            setActiveCodeTemplate(tpl);
          }}
        />
      )}

      {activeCodeTemplate && (
        <CodeAndExportModal
          template={activeCodeTemplate}
          onClose={() => setActiveCodeTemplate(null)}
        />
      )}

      {showGithubGuide && (
        <GitHubGuideModal
          onClose={() => setShowGithubGuide(false)}
        />
      )}

    </div>
  );
}
