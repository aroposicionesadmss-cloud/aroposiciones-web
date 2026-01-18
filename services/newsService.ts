
import { GoogleGenAI, Type } from "@google/genai";
import { NewsItem, CalendarEvent } from "../types";

const PROMPT = `
Analiza ÚNICAMENTE las fuentes oficiales de la Seguridad Social y el BOE proporcionadas abajo. 
REGLAS DE SEGURIDAD Y CERTEZA:
1. FUENTES EXCLUSIVAS: No uses información de blogs, noticias de prensa generalista, redes sociales o páginas de otras academias. Si la información no está en los links oficiales de la Sede Electrónica o el BOE, NO LA MUESTRES.
2. VERIFICACIÓN DE DOMINIO: Solo acepta datos cuyo origen sea estrictamente *.seg-social.es o boe.es.
3. CERTEZA TOTAL: No incorpores información incierta, previsiones no confirmadas o rumores. Si hay dudas sobre una fecha, no la incluyas.
4. CUERPOS ESPECÍFICOS: Solo busca información de:
   - Cuerpo Superior de Interventores y Auditores de la Seguridad Social (A1).
   - Cuerpo de Gestión de la Seguridad Social: Especialidad Auditoría y Contabilidad (A2).
   - Cuerpo de Administrativo Seguridad Social (C1).

FORMATO DE SALIDA (JSON):
- "news": 1 objeto por cada uno de los 3 cuerpos (el último hito publicado oficialmente).
- "calendar": Hitos temporales confirmados y publicados. Ordenados por isoDate (AAAA-MM-DD) de más reciente a más antiguo.

FUENTES DE VERDAD:
- Sede A1: https://www.seg-social.es/wps/portal/wss/internet/InformacionUtil/9950/e4e9f6fd-6371-42f8-8358-5202d2e5477e
- Sede A2/C1: https://www.seg-social.es/wps/portal/wss/internet/InformacionUtil/9950/39ab1d11-d414-42e5-98e0-dfff66d956a4
- BOE: https://www.boe.es/
`;

export async function fetchLiveNews(): Promise<{ news: NewsItem[], calendar: CalendarEvent[], sources: {title: string, uri: string}[] }> {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-pro-preview",
      contents: PROMPT,
      config: {
        tools: [{ googleSearch: {} }],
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
                  isNew: { type: Type.BOOLEAN }
                },
                required: ['id', 'category', 'title', 'date', 'isoDate', 'link', 'isNew']
              }
            },
            calendar: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  id: { type: Type.STRING },
                  category: { type: Type.STRING, enum: ['A1', 'A2', 'C1'] },
                  title: { type: Type.STRING },
                  date: { type: Type.STRING },
                  isoDate: { type: Type.STRING },
                  type: { type: Type.STRING, enum: ['Examen', 'Inscripción', 'Lista', 'Previsión'] },
                  description: { type: Type.STRING }
                },
                required: ['id', 'category', 'title', 'date', 'isoDate', 'type', 'description']
              }
            }
          },
          required: ['news', 'calendar']
        }
      }
    });

    const data = JSON.parse(response.text || '{"news": [], "calendar": []}');
    const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
    
    // Filtrado estricto de fuentes en los enlaces finales
    const sources = groundingChunks.map((chunk: any) => ({
      title: chunk.web?.title || 'Fuente Oficial SS',
      uri: chunk.web?.uri || '#'
    })).filter((s: any) => 
      s.uri !== '#' && 
      (s.uri.includes('seg-social.es') || s.uri.includes('boe.es'))
    );

    // Ordenar por fecha más reciente PRIMERO (Descendente)
    const sortedCalendar = (data.calendar as CalendarEvent[]).sort((a, b) => 
      new Date(b.isoDate).getTime() - new Date(a.isoDate).getTime()
    );

    const sortedNews = (data.news as NewsItem[]).sort((a, b) => 
      new Date(b.isoDate).getTime() - new Date(a.isoDate).getTime()
    );

    return { 
      news: sortedNews,
      calendar: sortedCalendar,
      sources: sources
    };
  } catch (error) {
    console.error("Error fetching official data:", error);
    return { news: [], calendar: [], sources: [] };
  }
}
