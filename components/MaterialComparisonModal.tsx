
import React from 'react';

interface MaterialComparisonModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const MaterialComparisonModal: React.FC<MaterialComparisonModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 md:p-8 bg-aro-navy/90 backdrop-blur-md animate-in fade-in duration-300">
      <div className="bg-white w-full max-w-6xl h-[90vh] md:h-auto overflow-hidden rounded-[2.5rem] shadow-2xl flex flex-col animate-in zoom-in-95 duration-500">
        
        {/* Header del Modal */}
        <div className="p-6 md:p-8 border-b border-slate-100 flex justify-between items-center bg-aro-light">
          <div>
            <p className="text-aro-gold text-[10px] font-bold uppercase tracking-[0.4em] mb-1">Demostración Técnica</p>
            <h3 className="text-2xl md:text-3xl font-serif text-aro-navy">La simplificación del éxito</h3>
          </div>
          <button 
            onClick={onClose}
            className="w-12 h-12 flex items-center justify-center rounded-full hover:bg-white hover:shadow-md transition-all group"
          >
            <svg className="w-6 h-6 text-slate-400 group-hover:text-aro-navy" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Contenido Comparativo */}
        <div className="flex-grow overflow-y-auto p-6 md:p-12">
          <div className="grid md:grid-cols-2 gap-12 items-start">
            
            {/* Lado A: Ley Pura */}
            <div className="space-y-6 opacity-60 grayscale hover:grayscale-0 transition-all duration-700">
              <div className="flex items-center space-x-3 mb-4">
                <span className="w-8 h-px bg-slate-300"></span>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Ley Pura (LGSS)</p>
              </div>
              <div className="bg-slate-50 p-6 md:p-8 rounded-2xl border border-slate-200 font-mono text-[11px] leading-relaxed text-slate-500 overflow-hidden relative">
                <p className="mb-4">
                  "Artículo 165. Caracteres de la prestación. 1. Las prestaciones de la Seguridad Social, así como los beneficios de sus entidades gestoras y de los servicios comunes y de las mutuas colaboradoras con la Seguridad Social, son inembargables de conformidad con lo establecido en la Ley 1/2000, de 7 de enero, de Enjuiciamiento Civil..."
                </p>
                <p className="mb-4">
                  "2. No podrá descontarse de las prestaciones ninguna cantidad sino en los supuestos y con los límites previstos en el artículo anterior y en el presente apartado, sin perjuicio de los descuentos que procedan por el cobro de prestaciones indebidas y por deudas con la Seguridad Social..."
                </p>
                <p>
                  "3. El derecho a las prestaciones de la Seguridad Social no podrá ser objeto de retención, sin perjuicio de lo establecido en el apartado anterior y en el artículo siguiente, de la compensación de deudas a favor de la entidad gestora..."
                </p>
                <div className="absolute inset-0 bg-gradient-to-t from-slate-50 to-transparent pt-32 flex items-end justify-center pb-4">
                   <p className="text-[9px] uppercase tracking-tighter italic">Contenido inabarcable sin guía técnica...</p>
                </div>
              </div>
              <p className="text-xs text-slate-400 italic">Resultado: Fatiga cognitiva, pérdida de tiempo y falta de jerarquía temática.</p>
            </div>

            {/* Lado B: Método ARO */}
            <div className="space-y-6">
              <div className="flex items-center space-x-3 mb-4">
                <span className="w-8 h-px bg-aro-gold"></span>
                <p className="text-[10px] font-bold text-aro-gold uppercase tracking-widest">Material Sistematizado ARO</p>
              </div>
              <div className="bg-white p-6 md:p-8 rounded-2xl border-2 border-aro-gold/20 shadow-xl shadow-aro-navy/5 relative overflow-hidden">
                <div className="absolute top-0 right-0 bg-aro-gold text-white text-[9px] font-bold px-4 py-1 rounded-bl-xl uppercase tracking-widest">
                  Ficha de Memoria
                </div>
                
                <h4 className="text-lg font-serif text-aro-navy mb-6 border-b border-aro-gold/10 pb-2">Protección de Prestaciones (Art. 165)</h4>
                
                <div className="space-y-4">
                  <div className="flex items-start space-x-4">
                    <div className="w-6 h-6 rounded-full bg-aro-gold/10 flex items-center justify-center flex-shrink-0 text-aro-gold">
                      <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" /></svg>
                    </div>
                    <div>
                      <p className="text-xs font-bold text-aro-navy uppercase tracking-tighter">Regla General: Inembargabilidad</p>
                      <p className="text-[11px] text-slate-500">Blindaje absoluto según Ley Enjuiciamiento Civil.</p>
                    </div>
                  </div>

                  <div className="bg-aro-navy/5 p-4 rounded-xl border-l-4 border-aro-navy">
                    <p className="text-[10px] font-bold text-aro-navy uppercase mb-1 flex items-center">
                      <svg className="w-3 h-3 mr-2 text-aro-gold" fill="currentColor" viewBox="0 0 20 20"><path d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" /></svg>
                      Clave de Examen: Excepciones
                    </p>
                    <ul className="text-[11px] text-slate-600 space-y-1 ml-5 list-disc">
                      <li>Cobro de prestaciones indebidas.</li>
                      <li>Deudas propias con la Seguridad Social.</li>
                      <li>Obligaciones alimenticias (Sentencia Judicial).</li>
                    </ul>
                  </div>

                  <div className="pt-4 flex justify-between items-center text-[10px] font-bold text-aro-gold uppercase tracking-widest border-t border-slate-50">
                    <span>Prioridad: Alta</span>
                    <span>Probabilidad Examen: 85%</span>
                  </div>
                </div>
              </div>
              <p className="text-xs text-aro-navy font-medium">Resultado: Comprensión inmediata, jerarquía de conceptos y ahorro del 70% en tiempo de estudio.</p>
            </div>

          </div>
        </div>

        {/* Footer del Modal */}
        <div className="p-8 border-t border-slate-100 bg-aro-light flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-sm text-slate-500 text-center md:text-left max-w-md">
            Este es solo un ejemplo de cómo tratamos cada uno de los temas del programa. Menos texto, más estructura.
          </p>
          <button 
            onClick={onClose}
            className="bg-aro-navy text-white px-10 py-4 rounded-xl font-bold text-[10px] uppercase tracking-widest hover:bg-aro-gold transition-all"
          >
            Cerrar demostración
          </button>
        </div>

      </div>
    </div>
  );
};

export default MaterialComparisonModal;
