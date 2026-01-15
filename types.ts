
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

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}
