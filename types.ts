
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
  title: string;
  date: string;
  isoDate: string; // Para ordenación YYYY-MM-DD
  link: string;
  isNew: boolean;
}

export interface CalendarEvent {
  id: string;
  category: 'A1' | 'A2' | 'C1';
  title: string;
  date: string; 
  isoDate: string; // Para ordenación YYYY-MM-DD
  type: 'Examen' | 'Inscripción' | 'Lista' | 'Previsión';
  description: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}
