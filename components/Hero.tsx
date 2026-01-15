
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section id="inicio" className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-slate-900">
      {/* Background patterns */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1920" 
          alt="Office Background" 
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/80 to-transparent"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10 grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-8">
          <div className="inline-flex items-center space-x-2 bg-indigo-500/10 border border-indigo-500/20 rounded-full px-4 py-1.5">
            <span className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse"></span>
            <span className="text-indigo-400 text-sm font-semibold uppercase tracking-wider">Convocatorias 2024 Abiertas</span>
          </div>
          
          <h1 className="text-5xl lg:text-7xl font-serif text-white leading-tight">
            Tu Plaza en la <br />
            <span className="text-indigo-400">Seguridad Social</span> <br />
            empieza aquí.
          </h1>
          
          <p className="text-slate-400 text-lg max-w-lg leading-relaxed">
            Preparamos a los futuros líderes del sistema de bienestar español. Metodología enfocada a resultados para los niveles A1, A2 y C1. 
            92% de aprobados en la última convocatoria.
          </p>
          
          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
            <a href="#oposiciones" className="bg-indigo-600 hover:bg-indigo-700 text-white text-center px-8 py-4 rounded-xl font-bold text-lg transition-all shadow-xl shadow-indigo-900/20 transform hover:-translate-y-1">
              Ver Oposiciones
            </a>
            <a href="#metodo" className="bg-white/10 hover:bg-white/20 text-white text-center border border-white/20 px-8 py-4 rounded-xl font-bold text-lg transition-all backdrop-blur-sm">
              Nuestro Método
            </a>
          </div>

          <div className="flex items-center space-x-6 pt-4">
            <div className="flex -space-x-3">
              {[1, 2, 3, 4].map(i => (
                <img 
                  key={i} 
                  src={`https://picsum.photos/seed/${i + 10}/100/100`} 
                  className="w-12 h-12 rounded-full border-2 border-slate-900 object-cover" 
                  alt="Student"
                />
              ))}
            </div>
            <div className="text-slate-400">
              <span className="block text-white font-bold">+1,200 alumnos</span>
              <span className="text-sm">estudiando con nosotros ahora</span>
            </div>
          </div>
        </div>

        <div className="hidden md:block relative">
          <div className="relative z-10 bg-white/5 backdrop-blur-sm p-2 rounded-3xl border border-white/10 transform rotate-3 shadow-2xl">
            <img 
              src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=800" 
              alt="Estudiante" 
              className="rounded-2xl shadow-inner shadow-black/20"
            />
          </div>
          <div className="absolute -top-6 -right-6 w-32 h-32 bg-indigo-600 rounded-full mix-blend-multiply filter blur-xl opacity-40 animate-blob"></div>
          <div className="absolute -bottom-8 -left-8 w-40 h-40 bg-purple-600 rounded-full mix-blend-multiply filter blur-xl opacity-40 animate-blob animation-delay-2000"></div>
          
          <div className="absolute top-1/2 -left-12 bg-white rounded-2xl p-4 shadow-2xl transform -translate-y-1/2 -rotate-3 hidden lg:block">
             <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                   <svg className="w-6 h-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                   </svg>
                </div>
                <div>
                   <p className="text-xs text-slate-500 font-semibold uppercase">Ratio de Éxito</p>
                   <p className="text-lg font-bold text-slate-900">92% Aprobados</p>
                </div>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
