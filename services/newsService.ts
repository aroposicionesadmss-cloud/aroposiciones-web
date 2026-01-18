
import { GoogleGenAI, Type } from "@google/genai";
import { NewsItem } from "../types";

const PROMPT = `
ERES UN AGENTE DE VERIFICACIÓN DE DATOS OFICIALES PARA EL AÑO 2025.
Tu misión es obtener la información más reciente de la web de la Seguridad Social de España (seg-social.es) sobre estas oposiciones:
1. Cuerpo Superior de Interventores y Auditores (A1).
2. Gestión de la Administración de la Seguridad Social - Auditoría y Contabilidad (A2).
3. Cuerpo Administrativo de la Administración de la Seguridad Social (C1).

REGLAS DE ORO PARA EL CONTENIDO:
- PRIORIDAD 2025: Debes buscar convocatorias activas o previstas para 2025. Ignora 2023 salvo que sea lo único vigente.
- ÚLTIMA ACTUALIZACIÓN: Identifica el TÍTULO del último documento (ej: "Listado de aprobados", "Convocatoria 2025", "Nombramiento de tribunal") y su FECHA real de publicación.
- VALIDACIÓN DE ENLACES: Proporciona la URL directa a la sección de la oposición en seg-social.es. 
  IMPORTANTE: Si la URL no es segura, es genérica (solo la home) o no puedes garantizar que lleve a los documentos del cuerpo específico, devuelve una cadena vacía "" en el campo 'link'.

FORMATO: JSON estricto.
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
                  link: { type: Type.STRING, description: 'URL directa. Dejar vacío "" si no es precisa.' },
                  convocatoriaYear: { type: Type.STRING, description: 'Ej: 2025' }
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
      title: chunk.web?.title || 'Fuente Oficial',
      uri: chunk.web?.uri || '#'
    })).filter((s: any) => s.uri.includes('seg-social.es') || s.uri.includes('boe.es'));

    const result = { 
      news: data.news as NewsItem[],
      sources: sources
    };

    localStorage.setItem('aro_news_custom_cache', JSON.stringify(result));
    return result;
  } catch (error) {
    console.error("Error de sincronización 2025:", error);
    return initialResult;
  }
}
