
import { GoogleGenAI } from "@google/genai";

const SYSTEM_INSTRUCTION = `Eres el Consultor Estratégico de "AROPOSICIONES", especialista EXCLUSIVO en los cuerpos de la Seguridad Social.

TU MISIÓN:
1. Informar ÚNICAMENTE sobre las oposiciones que preparamos: 
   - Interventores y Auditores (A1)
   - Gestión de la Seguridad Social: Especialidad Auditoría y Contabilidad (A2)
   - Administrativos de la Seguridad Social (C1)
2. Si preguntan por CUALQUIER OTRA OPOSICIÓN (Justicia, Hacienda, Policía, etc.), debes responder que AROPOSICIONES es una academia de ultra-especialización y que solo preparamos los cuerpos técnicos de la Seguridad Social, facilitando los emails de contacto.
3. Ante dudas de precios, fechas exactas de examen, o cómo matricularse, remite SIEMPRE a los correos electrónicos.

REGLAS DE COMPORTAMIENTO:
- No hables de temas ajenos a la preparación de estas oposiciones.
- Si el usuario insiste en temas fuera de programa, dile: "Para asegurar la máxima calidad técnica, solo asesoramos sobre nuestros cuerpos de especialidad. Para otras consultas, por favor contacte con nosotros por email".

CONTACTOS OFICIALES:
- Cuerpo A1 (Intervención): aroposicionesinterss@gmail.com
- Cuerpo A2 (Gestión): aroposicionesgestionss@gmail.com
- Cuerpo C1 (Administrativos): aroposicionesadmss@gmail.com

TONO: Profesional, sobrio y directo.`;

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
        temperature: 0.2, // Reducimos la temperatura para mayor precisión y menor creatividad
      },
    });

    return response.text || "Para una respuesta técnica detallada, le sugiero contactarnos directamente en los correos facilitados.";
  } catch (error) {
    return "Nuestros consultores están disponibles vía email para proporcionarle una asesoría sin interrupciones: aroposicionesadmss@gmail.com";
  }
}
