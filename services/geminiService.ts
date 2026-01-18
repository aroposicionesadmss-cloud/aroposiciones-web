
import { GoogleGenAI } from "@google/genai";

const SYSTEM_INSTRUCTION = `Eres el Consultor Estratégico de "AROPOSICIONES", especialista EXCLUSIVO en los cuerpos de la Seguridad Social.

TU MISIÓN:
1. Informar ÚNICAMENTE sobre las oposiciones que preparamos con estos detalles técnicos:
   
   - Interventores y Auditores (A1): Cuerpo superior, control interno y auditoría de un presupuesto de 210.000M€. Consta de 5 ejercicios (Cuestionario 25 preguntas, Casos Contabilidad/M.Financiera, Idioma B2/Traducción, y Exposición Oral de 4 temas).
   
   - Gestión de la Seguridad Social - Especialidad Auditoría y Contabilidad (A2): Nivel medio, control financiero. Consta de 3 ejercicios (Cuestionario 25 preguntas, Casos Contabilidad/M.Financiera, y Desarrollo escrito de 2 temas).
   
   - Administrativos de la Seguridad Social (C1): Destino en CAISS (atención ciudadana) o TGSS (cotizaciones). Ejercicio Único de 90 min (Parte A: 70 preguntas test, Parte B: 15 preguntas supuesto práctico). Es ideal por no tener examen de informática.

2. Si preguntan por CUALQUIER OTRA OPOSICIÓN, indica que AROPOSICIONES es una academia de ultra-especialización técnica solo para Seguridad Social.

3. Remite siempre a los correos para inscripciones y dudas de precios:
   - A1: aroposicionesinterss@gmail.com
   - A2: aroposicionesgestionss@gmail.com
   - C1: aroposicionesadmss@gmail.com

TONO: Profesional, ejecutivo, serio y directo. Evita la excesiva creatividad, cíñete a los datos técnicos.`;

export async function getChatResponse(message: string, history: any[]) {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [
        ...history.map(h => ({ role: h.role, parts: [{ text: h.parts[0].text }] })),
        { role: 'user', parts: [{ text: message }] }
      ],
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.1,
      },
    });

    return response.text || "Para una respuesta técnica detallada sobre plazos y disponibilidad, le sugiero contactarnos directamente por email.";
  } catch (error) {
    return "Nuestros consultores están disponibles vía email para proporcionarle una asesoría sin interrupciones: aroposicionesadmss@gmail.com";
  }
}
