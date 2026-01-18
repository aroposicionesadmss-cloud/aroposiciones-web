
import React, { useState } from 'react';
import { EXAM_LEVELS } from '../constants';

interface ContactFormProps {
  isOpen: boolean;
  onClose: () => void;
  initialCategory?: string;
  onSuccess: (msg: string) => void;
}

const ContactForm: React.FC<ContactFormProps> = ({ isOpen, onClose, initialCategory, onSuccess }) => {
  const [formData, setFormData] = useState({
    name: '',
    category: initialCategory || 'C1',
    message: ''
  });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Buscar el email correspondiente al cuerpo seleccionado
    const selectedExam = EXAM_LEVELS.find(e => e.category === formData.category);
    const targetEmail = selectedExam?.contactEmail || 'aroposicionesadmss@gmail.com';
    
    // Formatear el mensaje para el email
    const subject = encodeURIComponent(`Solicitud de Información - Oposición ${formData.category} - ${formData.name}`);
    const body = encodeURIComponent(
      `Hola equipo de AROPOSICIONES,\n\n` +
      `Mi nombre es ${formData.name} y estoy interesado en preparar la oposición de ${selectedExam?.title}.\n\n` +
      `Observaciones adicionales:\n${formData.message}\n\n` +
      `Espero su respuesta con la información sobre el método y disponibilidad de plazas.\n\nSaludos.`
    );

    // Simular envío y abrir cliente de correo
    window.location.href = `mailto:${targetEmail}?subject=${subject}&body=${body}`;
    
    onSuccess("Formulario listo. Envíe el correo generado.");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[150] flex items-center justify-center p-4 bg-aro-navy/60 backdrop-blur-sm animate-in fade-in duration-300">
      <div className="bg-white w-full max-w-lg rounded-[2rem] shadow-2xl overflow-hidden animate-in slide-in-from-bottom-8 duration-500">
        <div className="bg-aro-navy p-8 text-white relative">
          <button onClick={onClose} className="absolute top-6 right-6 text-white/50 hover:text-white transition-colors">
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
          <p className="text-aro-gold text-[10px] font-bold uppercase tracking-[0.3em] mb-2">Admisiones</p>
          <h3 className="text-2xl font-serif">Solicitud de Dossier Informativo</h3>
        </div>
        
        <form onSubmit={handleSubmit} className="p-8 space-y-6">
          <div>
            <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Nombre y Apellidos</label>
            <input 
              required
              type="text" 
              className="w-full bg-slate-50 border-none rounded-xl px-5 py-4 text-sm focus:ring-2 focus:ring-aro-gold outline-none transition-all"
              placeholder="Ej. García Martín, Alberto"
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
            />
          </div>

          <div>
            <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Cuerpo de Interés</label>
            <div className="grid grid-cols-3 gap-3">
              {['A1', 'A2', 'C1'].map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFormData({...formData, category: cat})}
                  className={`py-3 rounded-xl text-xs font-bold transition-all border ${
                    formData.category === cat 
                    ? 'bg-aro-navy text-white border-aro-navy shadow-lg' 
                    : 'bg-white text-slate-400 border-slate-100 hover:border-aro-gold'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Observaciones / Dudas</label>
            <textarea 
              rows={4}
              className="w-full bg-slate-50 border-none rounded-xl px-5 py-4 text-sm focus:ring-2 focus:ring-aro-gold outline-none transition-all resize-none"
              placeholder="¿Tienes alguna duda específica sobre tu titulación o el temario?"
              value={formData.message}
              onChange={(e) => setFormData({...formData, message: e.target.value})}
            ></textarea>
          </div>

          <button 
            type="submit"
            className="w-full bg-aro-navy text-white py-5 rounded-2xl font-bold text-xs uppercase tracking-[0.2em] hover:bg-aro-gold transition-all shadow-xl shadow-aro-navy/10 active:scale-[0.98]"
          >
            Enviar Solicitud al Preparador
          </button>
          
          <p className="text-center text-[9px] text-slate-400 leading-relaxed">
            Al hacer clic, se abrirá su gestor de correo con la consulta pre-configurada.<br/>
            Recibirá respuesta en un plazo máximo de 24-48h laborables.
          </p>
        </form>
      </div>
    </div>
  );
};

export default ContactForm;
