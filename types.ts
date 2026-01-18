
export interface ExamLevel {
  id: string;
  title: string;
  category: 'A1' | 'A2' | 'C1';
  description: string;
  salary: string;
  requirements: string;
  features: string[];
  imageUrl: string;
  contactEmail: string;
  infoUrl: string;
}

export interface NewsItem {
  id: string;
  category: 'A1' | 'A2' | 'C1';
  title: string; // Título del último documento (ej: 'Lista provisional de admitidos')
  date: string;  // Fecha del hito
  isoDate: string; 
  link: string;
  convocatoriaYear: string; // Año de la convocatoria más reciente
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}
