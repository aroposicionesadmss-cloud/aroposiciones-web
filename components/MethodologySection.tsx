
import React from 'react';

const methodologyPoints = [
  {
    title: "Material Sistematizado",
    description: "Temarios propios diseñados para el examen. No es una reproducción literal de la norma; es contenido estructurado y analizado para un estudio eficiente.",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    )
  },
  {
    title: "Envío Semanal y Progresivo",
    description: "Entrega de materiales sucesiva. Recibes el contenido a medida que avanzas, garantizando un ritmo constante con el objetivo puesto en el examen.",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    )
  },
  {
    title: "Seguimiento Individualizado",
    description: "Contacto directo y personal. El preparador adapta la planificación a tu capacidad y disponibilidad de tiempo real.",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
      </svg>
    )
  },
  {
    title: "Control de Aprendizaje",
    description: "Exámenes de control y simulacros al término de cada bloque, replicando fielmente la modalidad oficial de examen de cada cuerpo.",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
      </svg>
    )
  },
  {
    title: "Actualización Permanente",
    description: "El material se actualiza progresivamente ante cualquier cambio normativo en el complejo ámbito de la Seguridad Social.",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
      </svg>
    )
  }
];

const MethodologySection: React.FC = () => {
  return (
    <section id="metodo" className="py-24 bg-white scroll-mt-20">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-16 gap-8">
          <div className="max-w-2xl">
            <h2 className="text-sm font-bold text-aro-gold uppercase tracking-[0.3em] mb-4">Metodología de Éxito</h2>
            <h3 className="text-4xl md:text-5xl font-serif text-aro-navy mb-6">Un enfoque personalizado y pragmático</h3>
            <p className="text-slate-600 text-lg leading-relaxed">
              En AROPOSICIONES avanzamos según tu disponibilidad real de tiempo, con el punto de mira puesto exclusivamente en obtener el mejor resultado el día del examen.
            </p>
          </div>
          <div className="hidden lg:block">
             <div className="bg-aro-light p-6 rounded-2xl border-l-4 border-aro-gold">
                <p className="text-aro-navy font-bold text-sm italic">"Tu preparación se adapta a ti, no tú a la academia."</p>
             </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {methodologyPoints.map((point, index) => (
            <div 
              key={index}
              className={`group bg-white p-10 rounded-3xl border border-slate-100 hover:border-aro-gold/20 hover:shadow-2xl hover:shadow-slate-200/50 transition-all duration-500 flex flex-col h-full ${index === 4 ? 'lg:col-span-2' : ''}`}
            >
              <div className="text-aro-gold mb-6 group-hover:scale-110 transition-transform duration-500 origin-left">
                {point.icon}
              </div>
              <h4 className="text-xl font-bold text-aro-navy mb-4 uppercase tracking-tight">{point.title}</h4>
              <p className="text-slate-500 text-sm leading-relaxed font-light">
                {point.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MethodologySection;
