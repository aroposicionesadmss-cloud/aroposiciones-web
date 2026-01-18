
import React, { useState, useEffect, useCallback } from 'react';
import Navbar from './components/Navbar';
import ExamCard from './components/ExamCard';
import NewsSection from './components/NewsSection';
import Chatbot from './components/Chatbot';
import ContactForm from './components/ContactForm';
import MethodologySection from './components/MethodologySection';
import { EXAM_LEVELS } from './constants';
import { fetchLiveNews } from './services/newsService';
import { NewsItem } from './types';

const App: React.FC = () => {
  const [toast, setToast] = useState<{message: string, show: boolean}>({ message: '', show: false });
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string | undefined>(undefined);
  
  const [news, setNews] = useState<NewsItem[]>([]);
  const [sources, setSources] = useState<{title: string, uri: string}[]>([]);
  const [isLoadingData, setIsLoadingData] = useState(true);

  const loadData = useCallback(async (silent = false) => {
    if (!silent) setIsLoadingData(true);
    const data = await fetchLiveNews();
    setNews(data.news);
    setSources(data.sources);
    setIsLoadingData(false);
  }, []);

  useEffect(() => {
    loadData();
    const interval = setInterval(() => loadData(true), 20 * 60 * 1000); 
    return () => clearInterval(interval);
  }, [loadData]);

  const showToast = (message: string) => {
    setToast({ message, show: true });
    setTimeout(() => setToast({ message: '', show: false }), 4000);
  };

  const openContactWithCategory = (category: string) => {
    setSelectedCategory(category);
    setIsContactModalOpen(true);
  };

  const copyToClipboard = (text: string) => {
    const textArea = document.createElement("textarea");
    textArea.value = text;
    document.body.appendChild(textArea);
    textArea.select();
    try {
      document.execCommand('copy');
      showToast("Copiado. Su plaza en el BOE está más cerca");
    } catch (err) {
      showToast("Error al copiar el email");
    }
    document.body.removeChild(textArea);
  };

  return (
    <div className="min-h-screen bg-aro-light flex flex-col">
      <Navbar />

      {/* HERO SECTION */}
      <section id="inicio" className="relative min-h-[90vh] md:h-[90vh] flex items-center overflow-hidden scroll-mt-20 py-20 md:py-0">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&q=80&w=1920" 
            className="w-full h-full object-cover"
            alt="Oficina Institucional"
          />
          <div className="absolute inset-0 hero-overlay"></div>
        </div>
        <div className="container mx-auto px-6 relative z-10 text-center md:text-left">
          <div className="max-w-3xl animate-in fade-in slide-in-from-bottom-8 duration-1000">
            <h1 className="text-4xl md:text-7xl font-serif text-white mb-10 md:mb-12 leading-tight">
              ARO<span className="hidden md:inline">POSICIONES</span><span className="md:hidden">P.</span>:<br />
              <span className="text-aro-gold italic">especializados</span><br />
              en la Seguridad Social
            </h1>
            <button 
              onClick={() => setIsContactModalOpen(true)}
              className="bg-aro-gold text-white px-8 md:px-12 py-5 md:py-6 rounded-2xl font-bold text-xs uppercase tracking-widest hover:bg-white hover:text-aro-navy transition-all shadow-2xl shadow-black/20"
            >
              Solicitar plaza personalizada
            </button>
          </div>
        </div>
      </section>

      {/* CUERPOS PREPARADOS */}
      <section id="oposiciones" className="py-24 bg-aro-light scroll-mt-20">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-sm font-bold text-aro-gold uppercase tracking-[0.3em] mb-4">Cuerpos Técnicos</h2>
            <h3 className="text-3xl md:text-4xl font-serif text-aro-navy mb-4">¿Qué oposiciones preparamos?</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {EXAM_LEVELS.map(exam => (
              <ExamCard key={exam.id} exam={exam} onCopy={showToast} />
            ))}
          </div>
        </div>
      </section>

      <MethodologySection />

      {/* ACTUALIDAD DE LOS CUERPOS - Sección Unificada */}
      <div id="actualidad" className="scroll-mt-20 bg-white py-24 border-y border-slate-100">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div className="max-w-xl">
              <div className="flex items-center space-x-2 mb-4">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                </span>
                <h2 className="text-sm font-bold text-aro-gold uppercase tracking-[0.3em]">Actualidad Oficial</h2>
              </div>
              <h3 className="text-3xl md:text-4xl font-serif text-aro-navy">Información Útil Seguridad Social</h3>
            </div>
            <button 
              onClick={() => loadData()}
              disabled={isLoadingData}
              className="group flex items-center space-x-2 text-aro-navy hover:text-aro-gold transition-colors disabled:opacity-50"
            >
              <svg className={`w-5 h-5 ${isLoadingData ? 'animate-spin' : 'group-hover:rotate-180 transition-transform duration-500'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
              <span className="text-[10px] font-bold uppercase tracking-widest">{isLoadingData ? 'Consultando Sede...' : 'Actualizar'}</span>
            </button>
          </div>
          
          <NewsSection news={news} sources={sources} loading={isLoadingData && news.length === 0} />
        </div>
      </div>

      {/* CONTACTO */}
      <section id="contacto" className="py-24 bg-aro-light scroll-mt-20">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-5 gap-16 items-start">
            <div className="lg:col-span-2 space-y-8">
              <h2 className="text-sm font-bold text-aro-gold uppercase tracking-[0.3em]">Directo</h2>
              <h3 className="text-3xl md:text-5xl font-serif text-aro-navy leading-tight">Contacta con nosotros</h3>
              <p className="text-slate-600 leading-relaxed">Asesoramiento técnico especializado para tu futuro profesional. Preparación boutique e individualizada.</p>
            </div>

            <div className="lg:col-span-3 grid grid-cols-1 gap-4 md:gap-6">
              {EXAM_LEVELS.map((exam) => (
                <div key={exam.id} className="group bg-white p-6 md:p-8 rounded-2xl border border-transparent hover:border-aro-gold/30 transition-all duration-500 flex flex-col sm:flex-row sm:items-center justify-between gap-6 shadow-sm">
                  <div className="flex items-center space-x-4 md:space-x-6 min-w-0 flex-1">
                    <div className="w-12 h-12 md:w-16 md:h-16 bg-aro-light rounded-xl md:rounded-2xl flex items-center justify-center text-aro-navy group-hover:text-aro-gold transition-colors flex-shrink-0">
                      <svg className="w-6 h-6 md:w-8 md:h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-[9px] md:text-[10px] font-bold text-aro-gold uppercase tracking-widest mb-1">Cuerpo {exam.category}</p>
                      <p className="text-aro-navy font-bold text-sm md:text-lg leading-tight break-words">
                        {exam.title.split('(')[0]}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-row gap-2 md:gap-3 flex-shrink-0">
                    <button 
                      onClick={() => openContactWithCategory(exam.category)} 
                      className="flex-1 sm:flex-none bg-aro-navy text-white px-4 md:px-8 py-3 md:py-4 rounded-xl text-[9px] md:text-[10px] font-bold uppercase tracking-widest hover:bg-aro-gold transition-all whitespace-nowrap"
                    >
                      Información
                    </button>
                    <button 
                      onClick={() => copyToClipboard(exam.contactEmail)} 
                      className="flex-1 sm:flex-none bg-white border-2 border-aro-navy/10 text-aro-navy px-4 md:px-6 py-3 md:py-4 rounded-xl hover:border-aro-gold hover:text-aro-gold transition-all text-[9px] md:text-[10px] font-bold uppercase tracking-widest flex items-center justify-center whitespace-nowrap"
                    >
                      <svg className="w-3 h-3 md:w-4 md:h-4 mr-1 md:mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2" />
                      </svg>
                      Copiar
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <footer className="py-12 bg-aro-navy text-white text-center">
        <div className="container mx-auto px-6 font-serif text-2xl mb-4">ARO<span className="text-aro-gold italic">POSICIONES</span></div>
        <p className="text-[9px] text-white/40 uppercase tracking-[0.5em]">Gestión de Alto Rendimiento en Seguridad Social</p>
      </footer>

      {toast.show && (
        <div className="fixed bottom-12 left-1/2 -translate-x-1/2 z-[200] bg-aro-navy text-white px-8 py-4 rounded-xl shadow-2xl text-[10px] font-bold uppercase tracking-widest border border-white/10 text-center animate-in slide-in-from-bottom-8 duration-500">
          {toast.message}
        </div>
      )}

      <ContactForm isOpen={isContactModalOpen} onClose={() => setIsContactModalOpen(false)} initialCategory={selectedCategory} onSuccess={showToast} />
      <Chatbot />
    </div>
  );
};

export default App;
