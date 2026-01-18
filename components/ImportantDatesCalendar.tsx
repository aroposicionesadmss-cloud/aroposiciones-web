
import React from 'react';
import { CalendarEvent } from '../types';

interface ImportantDatesCalendarProps {
  events: CalendarEvent[];
  loading: boolean;
}

const ImportantDatesCalendar: React.FC<ImportantDatesCalendarProps> = ({ events, loading }) => {
  if (loading) {
    return (
      <div className="flex space-x-6 overflow-x-auto pb-8 scrollbar-hide">
        {[1, 2, 3].map(i => (
          <div key={i} className="min-w-[300px] h-48 bg-slate-100 rounded-3xl animate-pulse"></div>
        ))}
      </div>
    );
  }

  return (
    <div className="relative">
      {/* Línea de fondo decorativa */}
      <div className="absolute top-1/2 left-0 w-full h-px bg-slate-100 -translate-y-1/2 hidden md:block"></div>
      
      <div className="flex space-x-6 overflow-x-auto pb-8 pt-4 px-2 snap-x scrollbar-hide">
        {events.length > 0 ? events.map((event, idx) => (
          <div 
            key={event.id}
            className="snap-center min-w-[280px] md:min-w-[320px] bg-white rounded-[2rem] border border-slate-100 p-8 shadow-xl shadow-slate-200/50 hover:shadow-2xl hover:border-aro-gold/30 transition-all duration-500 group relative"
          >
            <div className="flex items-center justify-between mb-6">
              <span className={`px-3 py-1 rounded-full text-[9px] font-bold uppercase tracking-widest ${
                event.category === 'A1' ? 'bg-aro-navy text-white' : 
                event.category === 'A2' ? 'bg-aro-gold text-white' : 
                'bg-slate-200 text-aro-navy'
              }`}>
                Cuerpo {event.category}
              </span>
              <span className="text-aro-gold font-serif text-lg italic">{event.date}</span>
            </div>

            <div className="mb-4">
              <div className="flex items-center space-x-2 mb-2">
                <span className={`w-2 h-2 rounded-full ${
                  event.type === 'Examen' ? 'bg-red-500' :
                  event.type === 'Inscripción' ? 'bg-green-500' :
                  'bg-blue-500'
                }`}></span>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{event.type}</p>
              </div>
              <h4 className="text-aro-navy font-bold text-lg leading-tight group-hover:text-aro-gold transition-colors">
                {event.title}
              </h4>
            </div>

            <p className="text-[11px] text-slate-500 leading-relaxed font-light">
              {event.description}
            </p>

            {/* Decoración del conector */}
            <div className="hidden md:block absolute -top-4 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-white border-2 border-aro-gold z-10 scale-0 group-hover:scale-100 transition-transform"></div>
          </div>
        )) : (
          <div className="w-full text-center py-12 text-slate-400 italic text-sm">
            No se han detectado hitos temporales próximos en las fuentes oficiales.
          </div>
        )}
      </div>
      
      {/* Indicador de scroll para móvil */}
      <div className="flex justify-center md:hidden space-x-2 mt-4">
        <div className="w-8 h-1 bg-aro-gold rounded-full"></div>
        <div className="w-2 h-1 bg-slate-200 rounded-full"></div>
        <div className="w-2 h-1 bg-slate-200 rounded-full"></div>
      </div>
    </div>
  );
};

export default ImportantDatesCalendar;
