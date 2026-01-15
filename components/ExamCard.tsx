
import React from 'react';
import { ExamLevel } from '../types';

interface ExamCardProps {
  exam: ExamLevel;
  onCopy: (msg: string) => void;
}

const ExamCard: React.FC<ExamCardProps> = ({ exam, onCopy }) => {
  return (
    <div className="group bg-white rounded-xl overflow-hidden shadow-sm card-hover flex flex-col h-full border border-slate-100">
      <div className="relative h-56 overflow-hidden">
        <img 
          src={exam.imageUrl} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
          alt={exam.title} 
        />
        <div className="absolute inset-0 bg-aro-navy/40"></div>
        <div className="absolute bottom-4 left-6">
          <span className="bg-aro-gold text-white px-3 py-1 text-[10px] font-bold uppercase tracking-widest rounded-md shadow-lg">
            Grupo {exam.category}
          </span>
        </div>
      </div>
      
      <div className="p-8 flex flex-col flex-grow">
        <h3 className="text-xl font-serif text-aro-navy mb-4 leading-tight">
          {exam.title}
        </h3>
        <p className="text-sm text-slate-500 font-light leading-relaxed mb-8">
          {exam.description}
        </p>
        
        <div className="space-y-4 mb-10 flex-grow">
          {exam.features.map((f, i) => (
            <div key={i} className="flex items-center text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
              <div className="w-1.5 h-1.5 bg-aro-gold rounded-full mr-3"></div>
              {f}
            </div>
          ))}
        </div>

        <div className="pt-4 border-t border-slate-50">
          <a 
            href={exam.infoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full bg-aro-navy text-white py-4 rounded-xl font-bold text-[10px] uppercase tracking-widest btn-transition hover:bg-aro-gold text-center block"
          >
            Ver Convocatoria Oficial
          </a>
        </div>
      </div>
    </div>
  );
};

export default ExamCard;
