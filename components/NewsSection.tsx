
import React from 'react';
import { NewsItem } from '../types';

interface NewsSectionProps {
  news: NewsItem[];
  sources: {title: string, uri: string}[];
  loading: boolean;
}

const NewsSection: React.FC<NewsSectionProps> = ({ news, sources, loading }) => {
  if (loading && news.length === 0) {
    return (
      <div className="grid gap-6">
        {[1, 2, 3].map(i => (
          <div key={i} className="bg-white p-10 rounded-3xl animate-pulse h-40 border border-slate-100 shadow-sm"></div>
        ))}
      </div>
    );
  }

  // Mapeo de nombres oficiales y enlaces proporcionados
  const bodyInfo: Record<string, { name: string, link: string }> = {
    'A1': {
      name: 'Cuerpo Superior de Interventores y Auditores',
      link: 'https://www.seg-social.es/wps/portal/wss/internet/InformacionUtil/9950/e4e9f6fd-6371-42f8-8358-5202d2e5477e'
    },
    'A2': {
      name: 'Gestión de la Administración de la Seguridad Social',
      link: 'https://www.seg-social.es/wps/portal/wss/internet/InformacionUtil/9950/39ab1d11-d414-42e5-98e0-dfff66d956a4'
    },
    'C1': {
      name: 'Cuerpo Administrativo de la Administración de la Seguridad Social',
      link: 'https://www.seg-social.es/wps/portal/wss/internet/InformacionUtil/9950/39ab1d11-d414-42e5-98e0-dfff66d956a4'
    }
  };

  return (
    <div className="grid gap-6">
      {news.map((item) => {
        const info = bodyInfo[item.category] || { name: 'Cuerpo de la Seguridad Social', link: '#' };
        
        return (
          <div 
            key={item.id}
            className="group bg-white p-8 md:p-10 rounded-3xl border border-slate-100 hover:border-aro-gold/40 hover:shadow-xl hover:shadow-aro-navy/5 transition-all duration-500 flex flex-col md:flex-row md:items-center gap-8 relative overflow-hidden"
          >
            {/* Badge de Año de Convocatoria */}
            <div className="absolute top-0 right-0 bg-aro-navy text-white px-8 py-2 rounded-bl-3xl text-[10px] font-bold uppercase tracking-[0.2em]">
              Convocatoria {item.convocatoriaYear}
            </div>

            <div className="flex items-center space-x-6 md:w-1/3">
              <div className={`flex items-center justify-center w-14 h-14 rounded-2xl font-bold text-lg shadow-sm flex-shrink-0 ${
                item.category === 'A1' ? 'bg-aro-navy text-white' : 
                item.category === 'A2' ? 'bg-aro-gold text-white' : 
                'bg-slate-200 text-aro-navy'
              }`}>
                {item.category}
              </div>
              <div>
                <p className="text-[9px] font-bold text-aro-gold uppercase tracking-widest mb-1">Cuerpo Oficial</p>
                <p className="text-aro-navy font-bold text-[11px] md:text-xs uppercase leading-tight">
                  {info.name}
                </p>
              </div>
            </div>

            <div className="flex-grow">
              <div className="flex items-center space-x-3 mb-2">
                <span className="bg-aro-gold/10 text-aro-gold text-[9px] font-bold px-3 py-1 rounded-full uppercase tracking-widest">
                  Última Actualización
                </span>
                <span className="text-[10px] font-semibold text-slate-400">{item.date}</span>
              </div>
              <h4 className="text-xl font-serif text-aro-navy group-hover:text-aro-gold transition-colors leading-snug">
                {item.title}
              </h4>
            </div>

            <div className="md:ml-auto">
              <a 
                href={info.link}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-aro-navy text-white px-8 py-4 rounded-xl text-[10px] font-bold uppercase tracking-widest hover:bg-aro-gold transition-all shadow-lg shadow-aro-navy/10 flex items-center group/btn"
              >
                Ver documento oficial
                <svg className="w-4 h-4 ml-3 group-hover/btn:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </a>
            </div>
          </div>
        );
      })}

      {sources.length > 0 && (
        <div className="mt-8 pt-6 border-t border-slate-100">
          <p className="text-[9px] font-bold text-slate-400 uppercase tracking-[0.3em] mb-4">Sincronización con Fuentes Oficiales:</p>
          <div className="flex flex-wrap gap-4">
            {sources.map((source, idx) => (
              <a 
                key={idx} 
                href={source.uri} 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-[10px] text-slate-400 hover:text-aro-navy transition-colors flex items-center"
              >
                <div className="w-1.5 h-1.5 bg-aro-gold rounded-full mr-2"></div>
                {source.title.length > 40 ? source.title.substring(0, 40) + '...' : source.title}
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default NewsSection;
