
import React from 'react';

const steps = [
  {
    phase: "Fase I",
    title: "Cimentación Normativa",
    desc: "Asimilación sistemática del temario. Construimos la base jurídica y técnica necesaria para entender la estructura de la Seguridad Social.",
    icon: "01"
  },
  {
    phase: "Fase II",
    title: "Intensificación Práctica",
    desc: "Resolución de casos, supuestos contables y tests de velocidad. Enfoque en la agilidad mental y precisión técnica.",
    icon: "02"
  },
  {
    phase: "Fase III",
    title: "Maestría y Simulación",
    desc: "Simulacros reales bajo presión de tiempo. Refinamiento de la exposición oral (A1) y técnica de examen definitiva.",
    icon: "03"
  }
];

const SuccessPath: React.FC = () => {
  return (
    <section className="py-24 bg-aro-navy text-white overflow-hidden relative">
      <div className="absolute top-0 right-0 w-1/3 h-full bg-white/5 skew-x-12 translate-x-1/2"></div>
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          <h2 className="text-sm font-bold text-aro-gold uppercase tracking-[0.4em] mb-4">El Camino a la Plaza</h2>
          <h3 className="text-4xl md:text-5xl font-serif mb-6">Hoja de Ruta del Opositor</h3>
          <div className="w-20 h-1 bg-aro-gold mx-auto"></div>
        </div>

        <div className="grid lg:grid-cols-3 gap-12">
          {steps.map((step, idx) => (
            <div key={idx} className="relative group">
              <div className="flex items-start space-x-6">
                <div className="flex-shrink-0">
                  <span className="text-6xl font-serif font-bold text-white/10 group-hover:text-aro-gold/20 transition-colors duration-500">
                    {step.icon}
                  </span>
                </div>
                <div className="pt-4">
                  <p className="text-aro-gold font-bold text-xs uppercase tracking-widest mb-2">{step.phase}</p>
                  <h4 className="text-2xl font-serif mb-4">{step.title}</h4>
                  <p className="text-white/60 text-sm leading-relaxed font-light">
                    {step.desc}
                  </p>
                </div>
              </div>
              {idx < 2 && (
                <div className="hidden lg:block absolute -right-6 top-1/2 w-12 h-[1px] bg-white/10"></div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SuccessPath;
