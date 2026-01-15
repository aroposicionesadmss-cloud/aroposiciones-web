
import React, { useState } from 'react';
import Navbar from './components/Navbar';
import ExamCard from './components/ExamCard';
import Chatbot from './components/Chatbot';
import { EXAM_LEVELS } from './constants';

const App: React.FC = () => {
  const [toast, setToast] = useState<{message: string, show: boolean}>({ message: '', show: false });

  const showToast = (message: string) => {
    setToast({ message, show: true });
    setTimeout(() => setToast({ message: '', show: false }), 4000);
  };

  const copyToClipboard = (text: string) => {
    const textArea = document.createElement("textarea");
    textArea.value = text;
    document.body.appendChild(textArea);
    textArea.select();
    try {
      document.execCommand('copy');
      showToast("Email copiado. ¡Escríbenos ahora!");
    } catch (err) {
      console.error('Error al copiar', err);
      showToast("Error al copiar el email");
    }
    document.body.removeChild(textArea);
  };

  return (
    <div className="min-h-screen bg-aro-light">
      <Navbar />

      {/* HERO SECTION */}
      <section id="inicio" className="relative h-[90vh] flex items-center overflow-hidden scroll-mt-20">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&q=80&w=1920" 
            className="w-full h-full object-cover"
            alt="Oficina de la Administración Pública"
          />
          <div className="absolute inset-0 hero-overlay"></div>
        </div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-3xl animate-in fade-in slide-in-from-bottom-8 duration-1000">
            <h1 className="text-5xl md:text-7xl font-serif text-white mb-8 leading-tight">
              AROPOSICIONES:<br />
              <span className="text-aro-gold">especializados</span><br />
              en la Seguridad Social
            </h1>
            <p className="text-xl text-white/90 mb-10 font-light leading-relaxed max-w-2xl">
              Metodología orientada a obtener resultados. Tu plaza de funcionario de carrera con un método personalizado.
            </p>
          </div>
        </div>
      </section>

      {/* METODOLOGÍA / CUERPOS */}
      <section id="oposiciones" className="py-24 bg-aro-light scroll-mt-20">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-sm font-bold text-aro-gold uppercase tracking-[0.3em] mb-4">Nuestro Método</h2>
            <h3 className="text-4xl font-serif text-aro-navy mb-4">Metodología orientada a cada opositor</h3>
            <p className="text-slate-500">Material sistematizado, seguimiento individual y preparación personalizada para asegurar tu éxito.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {EXAM_LEVELS.map(exam => (
              <ExamCard key={exam.id} exam={exam} onCopy={showToast} />
            ))}
          </div>
        </div>
      </section>

      {/* CONTACTO VISUAL */}
      <section id="contacto" className="py-32 bg-white scroll-mt-20">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-5 gap-16 items-start">
            
            {/* Texto de introducción lateral */}
            <div className="lg:col-span-2 space-y-8">
              <div className="space-y-4">
                <h2 className="text-sm font-bold text-aro-gold uppercase tracking-[0.3em]">Canales Directos</h2>
                <h3 className="text-4xl md:text-5xl font-serif text-aro-navy leading-tight">Contacto con los preparadores</h3>
              </div>
              <p className="text-slate-600 leading-relaxed text-lg">
                Para garantizar la máxima calidad, contamos con preparadores especializados y expertos en el área.
                <br /><br />
                Escríbenos directamente para solicitar una muestra de materiales o una sesión informativa.
              </p>
            </div>

            {/* Grid de tarjetas de contacto */}
            <div className="lg:col-span-3 grid md:grid-cols-1 gap-6">
              {EXAM_LEVELS.map((exam) => (
                <div 
                  key={exam.id}
                  className="group bg-aro-light p-8 rounded-2xl border border-transparent hover:border-aro-gold/30 transition-all duration-500 flex flex-col md:flex-row md:items-center justify-between gap-6"
                >
                  <div className="flex items-center space-x-6">
                    <div className="w-16 h-16 bg-white rounded-2xl shadow-sm flex items-center justify-center text-aro-navy group-hover:text-aro-gold transition-colors">
                      {exam.category === 'A1' ? (
                        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
                      ) : exam.category === 'A2' ? (
                        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>
                      ) : (
                        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
                      )}
                    </div>
                    <div>
                      <p className="text-[10px] font-bold text-aro-gold uppercase tracking-widest mb-1">Cuerpo {exam.category}</p>
                      <p className="text-aro-navy font-bold text-lg mb-1">{exam.contactEmail}</p>
                      <p className="text-slate-400 text-xs font-medium">Atención directa</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => copyToClipboard(exam.contactEmail)}
                    className="bg-white border border-slate-200 px-6 py-3 rounded-xl text-[10px] font-bold uppercase tracking-widest text-aro-navy hover:bg-aro-navy hover:text-white hover:border-aro-navy transition-all flex items-center group/btn"
                  >
                    <svg className="w-4 h-4 mr-2 opacity-50 group-hover/btn:opacity-100" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012-2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
                    </svg>
                    Copiar Email
                  </button>
                </div>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-16 bg-aro-navy text-white/50 text-center">
        <div className="container mx-auto px-6">
          <div className="text-white font-serif text-2xl mb-8">
            ARO<span className="text-aro-gold italic">POSICIONES</span>
          </div>
          <p className="text-[10px] uppercase tracking-[0.5em] max-w-lg mx-auto leading-relaxed">
            © de la Seguridad Social. <br />
            Excelencia técnica · Resultados garantizados · Formación de élite.
          </p>
        </div>
      </footer>

      {/* TOAST SYSTEM */}
      {toast.show && (
        <div className="fixed bottom-12 left-1/2 -translate-x-1/2 z-[200] animate-in fade-in slide-in-from-bottom-4 duration-300">
          <div className="bg-aro-navy text-white px-8 py-4 rounded-xl shadow-2xl flex items-center space-x-4 border border-white/10 backdrop-blur-lg">
            <div className="w-2 h-2 bg-aro-gold rounded-full animate-ping"></div>
            <span className="text-xs font-bold uppercase tracking-widest">{toast.message}</span>
          </div>
        </div>
      )}

      <Chatbot />
    </div>
  );
};

export default App;
