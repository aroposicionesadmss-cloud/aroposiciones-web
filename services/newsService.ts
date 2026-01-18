
import { GoogleGenAI, Type } from "@google/genai";
import { NewsItem } from "../types";

const PROMPT = `
EXTRACTOR DE INFORMACIÓN OFICIAL - SEGURIDAD SOCIAL:
Analiza la web oficial de la Seguridad Social (seg-social.es) y el BOE para los cuerpos:
1. Cuerpo Superior de Interventores y Auditores (A1).
2. Gestión de la Administración de la Seguridad Social - Especialidad Auditoría y Contabilidad (A2).
3. Cuerpo Administrativo de la Administración de la Seguridad Social (C1).

PARA CADA CUERPO (A1, A2, C1), DEBES EXTRAER:
- El año de la convocatoria más reciente.
- El título y la fecha del ÚLTIMO documento o hito añadido oficialmente (ej: 'Lista provisional de admitidos', 'Nombramiento de tribunal', etc.).
- El enlace directo a la sección de esa oposición.

FORMATO DE SALIDA: JSON estricto.
`;

export async function fetchLiveNews(): Promise<{ news: NewsItem[], sources: {title: string, uri: string}[] }> {
  const cachedData = localStorage.getItem('aro_news_custom_cache');
  let initialResult = { news: [], sources: [] };
  
  if (cachedData) {
    try { initialResult = JSON.parse(cachedData); } catch (e) {}
  }

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview", 
      contents: PROMPT,
      config: {
        tools: [{ googleSearch: {} }],
        thinkingConfig: { thinkingBudget: 0 },
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            news: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  id: { type: Type.STRING },
                  category: { type: Type.STRING, enum: ['A1', 'A2', 'C1'] },
                  title: { type: Type.STRING },
                  date: { type: Type.STRING },
                  isoDate: { type: Type.STRING },
                  link: { type: Type.STRING },
                  convocatoriaYear: { type: Type.STRING }
                },
                required: ['id', 'category', 'title', 'date', 'isoDate', 'link', 'convocatoriaYear']
              }
            }
          },
          required: ['news']
        }
      }
    });

    const data = JSON.parse(response.text || '{"news": []}');
    const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
    
    const sources = groundingChunks.map((chunk: any) => ({
      title: chunk.web?.title || 'Fuente Oficial SS',
      uri: chunk.web?.uri || '#'
    })).filter((s: any) => s.uri.includes('seg-social.es') || s.uri.includes('boe.es'));

    const result = { 
      news: data.news as NewsItem[],
      sources: sources
    };

    localStorage.setItem('aro_news_custom_cache', JSON.stringify(result));
    return result;
  } catch (error) {
    console.error("Error al obtener noticias oficiales:", error);
    return initialResult;
  }
}
