
import React from 'react';
import { NewsItem } from '../types';

interface NewsSectionProps {
  news: NewsItem[];
  sources: {title: string, uri: string}[];
  loading: boolean;
}

const NewsSection: React.FC<NewsSectionProps> = ({ news, sources, loading }) => {
  if (loading) {
    return (
      <div className="grid gap-4">
        {[1, 2, 3].map(i => (
          <div key={i} className="bg-aro-light p-6 rounded-2xl animate-pulse h-28 border border-slate-100"></div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid gap-4">
      {news.map((item) => (
        <a 
          key={item.id}
          href={item.link}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex flex-col md:flex-row md:items-center bg-aro-light p-6 rounded-2xl hover:bg-white hover:shadow-xl hover:shadow-slate-200/50 transition-all duration-500 border border-transparent hover:border-aro-gold/20"
        >
          <div className="flex items-center space-x-4 md:w-1/4 mb-4 md:mb-0">
            <span className={`flex items-center justify-center w-12 h-12 rounded-xl font-bold text-xs shadow-sm ${
              item.category === 'A1' ? 'bg-aro-navy text-white' : 
              item.category === 'A2' ? 'bg-aro-gold text-white' : 
              'bg-slate-300 text-aro-navy'
            }`}>
              {item.category}
            </span>
            <div className="flex flex-col">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Cuerpo</span>
              <span className="text-aro-navy font-bold text-xs">Seguridad Social</span>
            </div>
          </div>

          <div className="flex-grow md:px-8">
            <div className="flex items-center space-x-3 mb-1">
              {item.isNew && (
                <span className="inline-flex items-center px-2 py-0.5 rounded text-[9px] font-bold bg-green-100 text-green-700 uppercase tracking-tighter">
                  Última Resolución
                </span>
              )}
              <span className="text-[10px] font-medium text-slate-400">{item.date}</span>
            </div>
            <h4 className="text-aro-navy font-semibold group-hover:text-aro-gold transition-colors leading-tight">
              {item.title}
            </h4>
          </div>

          <div className="mt-4 md:mt-0 md:ml-4">
            <div className="inline-flex items-center text-[10px] font-bold uppercase tracking-widest text-aro-navy group-hover:translate-x-1 transition-transform">
              Acceder al BOE/Sede
              <svg className="w-4 h-4 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </div>
          </div>
        </a>
      ))}

      {sources.length > 0 && (
        <div className="mt-8 pt-6 border-t border-slate-50">
          <p className="text-[9px] font-bold text-slate-300 uppercase tracking-widest mb-3">Fuentes Verificadas:</p>
          <div className="flex flex-wrap gap-4">
            {sources.map((source, idx) => (
              <a 
                key={idx} 
                href={source.uri} 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-[9px] text-slate-400 hover:text-aro-gold transition-colors flex items-center"
              >
                <svg className="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20"><path d="M12.232 4.232a2.5 2.5 0 013.536 3.536l-1.225 1.224a.75.75 0 001.061 1.06l1.224-1.224a4 4 0 00-5.656-5.656l-3 3a4 4 0 00.225 5.865.75.75 0 00.977-1.138 2.5 2.5 0 01-.142-3.667l3-3z"></path><path d="M11.603 7.963a.75.75 0 00-.977 1.138 2.5 2.5 0 01.142 3.667l-3 3a2.5 2.5 0 01-3.536-3.536l1.225-1.224a.75.75 0 00-1.061-1.06l-1.224 1.224a4 4 0 105.656 5.656l3-3a4 4 0 00-.225-5.865z"></path></svg>
                {source.title.length > 30 ? source.title.substring(0, 30) + '...' : source.title}
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default NewsSection;
